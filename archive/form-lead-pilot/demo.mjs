import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';

const leads = [];
const form = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Website lead handoff demo</title>
<style>
  body { margin: 2rem auto; padding: 0 1rem; max-width: 34rem; font: 1rem/1.5 system-ui; }
  label, input, textarea { display: block; }
  input, textarea { box-sizing: border-box; width: 100%; margin: .3rem 0 1rem; font: inherit; }
  button { padding: .5rem .9rem; font: inherit; }
</style>
<main>
  <h1>Website lead handoff demo</h1>
  <p>Local demo. Use fictional details only. Entries reset when the demo stops.</p>
  <form method="post" action="/lead">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required maxlength="254">
    <label for="service">Service</label>
    <input id="service" name="service" required maxlength="120">
    <label for="message">Message</label>
    <textarea id="message" name="message" required maxlength="1000"></textarea>
    <button>Send test lead</button>
  </form>
  <p><a href="/leads">Inspect the demo destination</a></p>
</main>
</html>`;

function json(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(payload, null, 2));
}

const server = createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(form);
    return;
  }

  if (request.method === 'GET' && request.url === '/leads') {
    json(response, 200, leads);
    return;
  }

  if (request.method !== 'POST' || request.url !== '/lead') {
    json(response, 404, { error: 'Route not found' });
    return;
  }

  if (request.headers['content-type']?.split(';')[0] !== 'application/x-www-form-urlencoded') {
    json(response, 415, { error: 'Submit the demo form as URL-encoded fields' });
    return;
  }

  const body = [];
  let bytes = 0;
  try {
    for await (const chunk of request) {
      bytes += chunk.length;
      if (bytes > 20_000) {
        json(response, 413, { error: 'Form payload is too large' });
        return;
      }
      body.push(chunk);
    }
  } catch {
    return;
  }

  const fields = new URLSearchParams(Buffer.concat(body).toString('utf8'));
  const email = fields.get('email')?.trim() ?? '';
  const service = fields.get('service')?.trim() ?? '';
  const message = fields.get('message')?.trim() ?? '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !service || service.length > 120 || !message || message.length > 1000) {
    json(response, 422, { error: 'A valid email, service, and message are required' });
    return;
  }

  const lead = { id: randomUUID(), email, service, message };
  leads.push(lead);
  json(response, 201, { status: 'stored in the local demo destination', id: lead.id });
});

server.listen(Number(process.env.FORM_DEMO_PORT ?? 0), '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${server.address().port}`);
});
