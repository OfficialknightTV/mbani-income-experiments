import {randomUUID} from 'node:crypto';
import {validateOrderPayload} from './validate.mjs';

export function buildWorkflow({baseUrl, scenario = 'recover', now = new Date().toISOString()}) {
  const node = (id, name, type, typeVersion, position, parameters, extra = {}) => ({id, name, type: `n8n-nodes-base.${type}`, typeVersion, position, parameters, ...extra});
  const validator = `const validate = ${validateOrderPayload.toString()};`;
  const cache = {observed_at: new Date(Date.parse(now) - (scenario === 'expired-cache' ? 7200000 : 120000)).toISOString(), orders: [{id: 'CACHE-1', amount_cents: 1200, currency: 'USD'}]};
  const validateCode = `${validator}\nconst result = validate($input.first().json, ${JSON.stringify(now)});\nreturn [{json: {status: 'live', source: 'primary-api', stale: false, ...result}}];`;
  const fallbackCode = `${validator}\nconst result = validate(${JSON.stringify(cache)}, ${JSON.stringify(now)});\nreturn [{json: {status: 'fallback_stale', source: 'demo-cached-snapshot', stale: true, reason: 'PRIMARY_REQUEST_FAILED', ...result}}];`;
  const rejectedCode = "return [{json: {status: 'rejected', source: 'primary-api', error_code: 'INVALID_SOURCE_DATA', record_count: 0}}];";
  const failedCode = "return [{json: {status: 'failed', error_code: 'NO_VALID_SOURCE_OR_CACHE', record_count: 0}}];";
  const workflow = {
    id: `mbaniDemo${scenario.replaceAll('-', '')}`,
    name: `MBANI Reliability Demo - ${scenario}`,
    active: false,
    versionId: randomUUID(),
    settings: {executionOrder: 'v1'},
    nodes: [
      node('start', '01 - Run synthetic demo', 'manualTrigger', 1, [0, 0], {}),
      node('request', '02 - Fetch source with 3 attempts', 'httpRequest', 4.2, [260, 0], {url: `${baseUrl}/${scenario}`, options: {timeout: 3000, response: {response: {responseFormat: 'json'}}}}, {retryOnFail: true, maxTries: 3, waitBetweenTries: 1000, onError: 'continueErrorOutput'}),
      node('validate', '03 - Validate and total source', 'code', 2, [540, -100], {jsCode: validateCode}, {onError: 'continueErrorOutput'}),
      node('fallback', '04 - Validate bounded cached fallback', 'code', 2, [540, 180], {jsCode: fallbackCode}, {onError: 'continueErrorOutput'}),
      node('reject', '05 - Reject invalid source data', 'code', 2, [820, 30], {jsCode: rejectedCode}),
      node('fail', '06 - Report no valid data', 'code', 2, [820, 260], {jsCode: failedCode}),
      node('result', '07 - Return labelled result', 'noOp', 1, [1120, 0], {}),
      node('note', 'Demo scope', 'stickyNote', 1, [0, -300], {content: 'PERSONAL DEMO: synthetic local data only. GET requests, max 3 attempts. Cache is explicitly labelled stale. Invalid data is rejected. No messages, credentials or external business writes.', width: 820, height: 170}),
    ],
    connections: {
      '01 - Run synthetic demo': {main: [[{node: '02 - Fetch source with 3 attempts', type: 'main', index: 0}]]},
      '02 - Fetch source with 3 attempts': {main: [[{node: '03 - Validate and total source', type: 'main', index: 0}], [{node: '04 - Validate bounded cached fallback', type: 'main', index: 0}]]},
      '03 - Validate and total source': {main: [[{node: '07 - Return labelled result', type: 'main', index: 0}], [{node: '05 - Reject invalid source data', type: 'main', index: 0}]]},
      '04 - Validate bounded cached fallback': {main: [[{node: '07 - Return labelled result', type: 'main', index: 0}], [{node: '06 - Report no valid data', type: 'main', index: 0}]]},
      '05 - Reject invalid source data': {main: [[{node: '07 - Return labelled result', type: 'main', index: 0}]]},
      '06 - Report no valid data': {main: [[{node: '07 - Return labelled result', type: 'main', index: 0}]]},
    },
  };
  return workflow;
}
