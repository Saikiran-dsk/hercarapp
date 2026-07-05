export function getNextPeriodDate(lastStart, cycleLength) {
  const start = new Date(lastStart);
  start.setDate(start.getDate() + cycleLength);
  return start.toISOString().split('T')[0];
}

export function getOvulationDate(lastStart, cycleLength) {
  const start = new Date(lastStart);
  start.setDate(start.getDate() + (cycleLength - 14));
  return start.toISOString().split('T')[0];
}

export function getFertileWindow(lastStart, cycleLength) {
  const ovulation = getOvulationDate(lastStart, cycleLength);
  const start = new Date(ovulation);
  start.setDate(start.getDate() - 5);
  const end = new Date(ovulation);
  end.setDate(end.getDate() + 1);
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0],
  };
}
