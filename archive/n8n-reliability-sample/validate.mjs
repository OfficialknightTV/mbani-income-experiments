export function validateOrderPayload(payload, nowIso, maxAgeMs = 3600000) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('Payload must be an object');
  const observed = Date.parse(payload.observed_at);
  const now = Date.parse(nowIso);
  if (typeof payload.observed_at !== 'string' || !Number.isFinite(observed) || !Number.isFinite(now)) throw new Error('A valid observation timestamp is required');
  if (observed > now + 10000 || now - observed > maxAgeMs) throw new Error('Observation is expired or in the future');
  if (!Array.isArray(payload.orders) || payload.orders.length > 100) throw new Error('Expected at most 100 orders');
  const seen = new Set();
  let total = 0;
  const orders = payload.orders.map(order => {
    if (!order || typeof order.id !== 'string' || !/^[A-Z0-9-]{1,64}$/.test(order.id)) throw new Error('Invalid order ID');
    if (seen.has(order.id)) throw new Error('Duplicate order ID');
    seen.add(order.id);
    if (order.currency !== 'USD') throw new Error('Unsupported currency');
    if (!Number.isSafeInteger(order.amount_cents) || order.amount_cents < 0 || order.amount_cents > 1000000000) throw new Error('Invalid amount in cents');
    total += order.amount_cents;
    return {id: order.id, amount_cents: order.amount_cents, currency: 'USD'};
  });
  if (!Number.isSafeInteger(total)) throw new Error('Unsafe total');
  return {orders, total_cents: total, record_count: orders.length, currency: 'USD', observed_at: new Date(observed).toISOString()};
}
