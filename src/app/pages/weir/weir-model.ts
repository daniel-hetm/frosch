const G = 9.81;

export type Crest = { name: string; mu: number | null };

/** Discharge coefficients of common crests. The sharp one depends on the water depth. */
export const CRESTS: Crest[] = [
  { name: 'Sharp-crested, aerated (Rehbock)', mu: null },
  { name: 'Broad, sharp edges', mu: 0.5 },
  { name: 'Broad, rounded edges', mu: 0.54 },
  { name: 'Rounded crest', mu: 0.75 },
  { name: 'Roof-shaped, rounded', mu: 0.79 },
];

/** Poleni: Q = 2/3 · µ · b · √(2g) · h^(3/2), for a weir that is not submerged. */
export function weirFlow(crest: Crest, width: number, weirHeight: number, h: number) {
  const mu = crest.mu ?? 0.611 + (0.08 * h) / weirHeight;
  return { mu, discharge: (2 / 3) * mu * width * Math.sqrt(2 * G) * h ** 1.5 };
}
