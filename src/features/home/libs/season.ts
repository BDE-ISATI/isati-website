export function currentSeason(now: Date = new Date()) {
  const startYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  return {
    label: `${startYear}-${startYear + 1}`,
    from: new Date(startYear, 8, 1),
  };
}
