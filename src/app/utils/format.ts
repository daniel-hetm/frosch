/** Rounds to about three significant digits, without cutting off whole numbers. */
export function round(value: number | null | undefined, digits = 3): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return '–';
  }
  const size = Math.abs(value);
  const decimals =
    size === 0 ? 0 : Math.max(0, Math.min(6, digits - 1 - Math.floor(Math.log10(size))));
  // Adding 0 turns "-0" into "0".
  return (Number(value.toFixed(decimals)) + 0).toLocaleString('en', {
    maximumFractionDigits: decimals,
  });
}

/** Finds x between low and high where a rising function reaches the target. */
export function bisect(f: (x: number) => number, target: number, low: number, high: number) {
  for (let i = 0; i < 80; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}
