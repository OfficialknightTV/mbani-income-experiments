function nextEnergyMode(currentMode, usedEnergy, freeCapacity) {
  if (usedEnergy === 0) return 'harvest';
  if (freeCapacity === 0) return 'upgrade';
  return currentMode;
}

module.exports = { nextEnergyMode };
