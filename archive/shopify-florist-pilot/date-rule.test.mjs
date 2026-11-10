import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkDate } from './date-rule.mjs';

const mixed = { today: '2026-11-10', prepDays: [1, 3, 0] };

test('uses the longest preparation time in a mixed cart', () => {
  assert.deepEqual(checkDate({ ...mixed, selected: '2026-11-12' }), {
    status: 'too-early', earliest: '2026-11-13',
  });
  assert.deepEqual(checkDate({ ...mixed, selected: '2026-11-13' }), {
    status: 'ok', earliest: '2026-11-13',
  });
});

test('recomputes the threshold when the slowest item is removed', () => {
  assert.deepEqual(checkDate({ ...mixed, prepDays: [1, 0], selected: '2026-11-11' }), {
    status: 'ok', earliest: '2026-11-11',
  });
});

test('distinguishes a missing selection from an invalid calendar date', () => {
  assert.equal(checkDate({ ...mixed, selected: '' }).status, 'missing');
  assert.equal(checkDate({ ...mixed, selected: '2026-11-31' }).status, 'invalid');
  assert.equal(checkDate({ ...mixed, selected: '13/11/2026' }).status, 'invalid');
});

test('handles a leap day and zero-day preparation', () => {
  assert.equal(checkDate({ today: '2028-02-28', selected: '2028-02-29', prepDays: [1] }).status, 'ok');
  assert.equal(checkDate({ today: '2026-11-10', selected: '2026-11-10', prepDays: [0] }).status, 'ok');
});

test('rejects bad product or store-date inputs', () => {
  assert.throws(() => checkDate({ ...mixed, prepDays: [] }), TypeError);
  assert.throws(() => checkDate({ ...mixed, today: '2026-02-29' }), TypeError);
  assert.throws(() => checkDate({ ...mixed, prepDays: [undefined, 3] }), RangeError);
  assert.throws(() => checkDate({ ...mixed, prepDays: [1.5] }), RangeError);
});
