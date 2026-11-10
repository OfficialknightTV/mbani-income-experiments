import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';

const leads = [];
const form = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#000000">
<link rel="icon" href="data:,">
<title>Field Desk | Website lead handoff</title>
<style>
  :root {
    color-scheme: dark;
    --ink: #000;
    --white: #f5f5f5;
    --silver: #b9bbbd;
    --rule: #46494d;
    font-family: "Segoe UI", Arial, sans-serif;
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--ink); color: var(--white); }
  :focus-visible { outline: 2px solid var(--white); outline-offset: 4px; }
  .wrap { width: min(1056px, calc(100% - 48px)); margin-inline: auto; }
  .masthead { border-bottom: 1px solid var(--rule); }
  .masthead .wrap, footer { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .masthead .wrap { min-height: 64px; }
  .index { margin: 0; color: var(--silver); font: 600 .7rem/1.5 Consolas, monospace; letter-spacing: .13em; text-transform: uppercase; }
  .masthead strong { letter-spacing: .12em; font-size: .9rem; }
  main { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .9fr); gap: clamp(2rem, 8vw, 7rem); padding-block: clamp(2.5rem, 7vw, 6rem); }
  h1 { margin: .9rem 0 1.1rem; font-size: clamp(2.75rem, 6.8vw, 5.5rem); font-weight: 640; line-height: .97; letter-spacing: -.065em; }
  h1 span { display: block; color: var(--silver); }
  .intro { max-width: 37ch; color: var(--silver); line-height: 1.6; }
  .route { list-style: none; padding: 0; margin: 2rem 0 0; }
  .route li { display: grid; grid-template-columns: 2.4rem 1fr; gap: .5rem; padding-block: .72rem; border-top: 1px solid var(--rule); font-size: .93rem; }
  .route li span { color: var(--silver); }
  form { display: grid; align-content: start; gap: .85rem; padding: 1.25rem; border: 1px solid var(--rule); background: #101113; }
  h2 { margin: 0 0 .25rem; font-size: 1.3rem; font-weight: 620; }
  label { display: grid; gap: .35rem; font-size: .9rem; font-weight: 600; }
  input, textarea { width: 100%; min-height: 44px; padding: .65rem; border: 1px solid #73767a; border-radius: 0; background: #191b1e; color: var(--white); font: inherit; font-weight: 400; }
  textarea { min-height: 6rem; resize: vertical; }
  button { min-height: 46px; margin-top: .25rem; padding: .65rem 1rem; border: 0; border-radius: 0; background: var(--white); color: var(--ink); font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
  button:hover { background: var(--silver); }
  footer { border-top: 1px solid var(--rule); min-height: 64px; }
  footer a { display: grid; align-items: center; min-height: 44px; color: var(--white); text-underline-offset: .25em; font-size: .88rem; }
  @media (max-width: 720px) {
    .wrap { width: calc(100% - 32px); }
    main { grid-template-columns: 1fr; }
    form { padding: 1rem; }
  }
</style>
</head>
<body>
<header class="masthead">
  <div class="wrap"><strong>FIELD DESK</strong><p class="index">Local demo / 01</p></div>
</header>
<main class="wrap">
  <section aria-labelledby="handoff-title">
    <p class="index">Website lead handoff</p>
    <h1 id="handoff-title">From inquiry <span>to receipt.</span></h1>
    <p class="intro">Send a fictional inquiry and match the receipt ID to its entry in the demo destination. Entries reset when the demo stops.</p>
    <ol class="route">
      <li><span class="index" aria-hidden="true">01</span>Submit the form</li>
      <li><span class="index" aria-hidden="true">02</span>Copy the receipt ID</li>
      <li><span class="index" aria-hidden="true">03</span>Check the destination</li>
    </ol>
  </section>
  <form method="post" action="/lead" aria-labelledby="test-title">
    <h2 id="test-title">Test inquiry</h2>
    <label>Email <input id="email" name="email" type="email" required maxlength="254"></label>
    <label>Service <input id="service" name="service" required maxlength="120"></label>
    <label>Message <textarea id="message" name="message" required maxlength="1000"></textarea></label>
    <button>Send test lead <span aria-hidden="true">→</span></button>
  </form>
</main>
<footer class="wrap">
  <p class="index">Fictional data only</p>
  <a href="/leads">Inspect the demo destination</a>
</footer>
</body>
</html>`;

function json(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(payload, null, 2));
}

const server = createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/favicon.ico') {
    response.writeHead(204).end();
    return;
  }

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
