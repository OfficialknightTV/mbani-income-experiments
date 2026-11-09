import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {once} from 'node:events';
import {access, mkdtemp, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {promisify} from 'node:util';
import {buildWorkflow} from './build-workflow.mjs';

const execute = promisify(execFile);
const binary = process.env.MBANI_N8N_BIN;
assert.ok(binary, 'Set MBANI_N8N_BIN to the n8n package bin/n8n file.');
await access(binary);

const cases = [
  {name: 'recover', requests: 3, status: 'live', total: 1525},
  {name: 'fallback', requests: 3, status: 'fallback_stale', total: 1200},
  {name: 'invalid', requests: 1, status: 'rejected'},
  {name: 'expired-cache', requests: 3, status: 'failed'},
];
const now = new Date().toISOString();
const requestCounts = new Map();
const server = createServer((request, response) => {
  const scenario = request.url.slice(1);
  const count = (requestCounts.get(scenario) ?? 0) + 1;
  requestCounts.set(scenario, count);
  if (scenario === 'fallback' || scenario === 'expired-cache' || (scenario === 'recover' && count < 3)) {
    response.writeHead(503).end();
    return;
  }
  const order = {id: 'ORDER-1', amount_cents: 1525, currency: 'USD'};
  const orders = scenario === 'invalid' ? [order, order] : [order];
  response.writeHead(200, {'content-type': 'application/json'});
  response.end(JSON.stringify({observed_at: now, orders}));
});

const stateDir = await mkdtemp(join(tmpdir(), 'mbani-n8n-verify-'));
const env = Object.fromEntries(Object.entries(process.env).filter(
  ([key]) => !/^(N8N_|DB_|QUEUE_|EXECUTIONS_|NODE_OPTIONS$|NODE_PATH$|ALL_PROXY$|HTTPS?_PROXY$)/i.test(key),
));
Object.assign(env, {
  N8N_USER_FOLDER: stateDir,
  N8N_DIAGNOSTICS_ENABLED: 'false',
  N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
  N8N_TEMPLATES_ENABLED: 'false',
  N8N_LOG_LEVEL: 'error',
  NO_PROXY: '127.0.0.1,localhost',
});

async function runN8n(...args) {
  const {stdout} = await execute(process.execPath, [binary, ...args], {
    env,
    timeout: 90000,
    maxBuffer: 8 * 1024 * 1024,
    windowsHide: true,
  });
  return stdout.trim();
}

try {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const baseUrl = 'http://127.0.0.1:' + server.address().port;
  const version = await runN8n('--version');
  const workflows = cases.map(({name}) => buildWorkflow({baseUrl, scenario: name, now}));
  const input = join(stateDir, 'workflows.json');
  await writeFile(input, JSON.stringify(workflows));
  await runN8n('import:workflow', '--input=' + input);

  const verified = [];
  for (const [index, testCase] of cases.entries()) {
    const raw = await runN8n('execute', '--id=' + workflows[index].id, '--rawOutput');
    const report = raw.match(/(?:^|\r?\n)(\{[\s\S]*?\r?\n\})(?=\r?\n|$)/)?.[1];
    assert.ok(report, 'No n8n execution JSON for ' + testCase.name + ': ' + raw.slice(0, 1600));
    const resultData = JSON.parse(report).data.resultData;
    const records = resultData.runData['07 - Return labelled result'];
    assert.ok(records?.length, 'Result node did not run: ' + JSON.stringify(resultData.error ?? resultData.lastNodeExecuted));
    const output = records.at(-1).data.main[0][0].json;
    assert.equal(output.status, testCase.status, testCase.name);
    assert.equal(output.total_cents, testCase.total, testCase.name);
    assert.equal(requestCounts.get(testCase.name), testCase.requests, testCase.name);
    verified.push({scenario: testCase.name, requests: testCase.requests, output});
    console.log('PASS ' + testCase.name + ' | ' + testCase.requests + ' HTTP request(s) | ' + output.status);
  }
  await writeFile(new URL('./verification.json', import.meta.url), JSON.stringify({
    engine: 'n8n ' + version,
    verified_at: new Date().toISOString(),
    scope: 'Local workflow execution against synthetic HTTP responses',
    cases: verified,
  }, null, 2) + '\n');
} finally {
  server.close();
}
