import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateOrderPayload} from './validate.mjs';

const now = '2026-11-05T01:00:00.000Z';
const payload = () => ({observed_at: now, orders: [{id: 'ORD-1', amount_cents: 1200, currency: 'USD'}, {id: 'ORD-2', amount_cents: 3400, currency: 'USD'}]});

test('sums integer cents and only returns accepted fields', () => {
  const value = payload();
  value.orders[0].private_note = 'not exported';
  const result = validateOrderPayload(value, now);
  assert.equal(result.total_cents, 4600);
  assert.equal(result.record_count, 2);
  assert.equal('private_note' in result.orders[0], false);
});

test('a valid empty dataset is distinct from an invalid payload', () => {
  assert.equal(validateOrderPayload({observed_at: now, orders: []}, now).total_cents, 0);
  assert.throws(() => validateOrderPayload({}, now));
});

test('rejects duplicates rather than inflating totals', () => {
  const value = payload();
  value.orders[1].id = value.orders[0].id;
  assert.throws(() => validateOrderPayload(value, now), /Duplicate/);
});

test('rejects fractional, negative and non-numeric amounts', () => {
  for (const amount of [1.5, -1, '1200', Infinity, null, 1000000001]) {
    const value = payload();
    value.orders[0].amount_cents = amount;
    assert.throws(() => validateOrderPayload(value, now), /amount/);
  }
});

test('rejects mixed currencies, excessive data and invalid IDs', () => {
  const value = payload();
  value.orders[1].currency = 'EUR';
  assert.throws(() => validateOrderPayload(value, now), /currency/);
  assert.throws(() => validateOrderPayload({observed_at: now, orders: Array(101).fill({})}, now), /100/);
  value.orders = [{id: '../secret', amount_cents: 1, currency: 'USD'}];
  assert.throws(() => validateOrderPayload(value, now), /ID/);
});

test('rejects an expired snapshot, invalid timestamp or future observation', () => {
  for (const observed_at of ['2026-11-04T22:00:00Z', 'invalid', '2026-11-05T01:01:00Z', null]) {
    assert.throws(() => validateOrderPayload({...payload(), observed_at}, now));
  }
});
