const assert = require('node:assert/strict');
const test = require('node:test');
const { nextEnergyMode } = require('./energy-mode.cjs');

test('an empty creep switches to harvesting', () => {
  assert.equal(nextEnergyMode('upgrade', 0, 50), 'harvest');
});

test('a full creep switches to upgrading', () => {
  assert.equal(nextEnergyMode('harvest', 50, 0), 'upgrade');
});

test('a partially full creep preserves the mode it was already in', () => {
  assert.equal(nextEnergyMode('harvest', 20, 30), 'harvest');
  assert.equal(nextEnergyMode('upgrade', 20, 30), 'upgrade');
});

test('a cycle switches modes only at empty and full', () => {
  const cargoAcrossTicks = [0, 20, 50, 20, 0];
  let mode = 'upgrade';
  const decisions = cargoAcrossTicks.map(energy => {
    mode = nextEnergyMode(mode, energy, 50 - energy);
    return mode;
  });
  assert.deepEqual(decisions, ['harvest', 'harvest', 'upgrade', 'upgrade', 'harvest']);
});
