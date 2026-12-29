import { CRESTS, weirFlow } from './weir-model';

describe('weir', () => {
  it('calculates like by hand', () => {
    // 2/3 · 0.5 · 10 · 4.429 · 1
    expect(weirFlow(CRESTS[1], 10, 2, 1).discharge).toBeCloseTo(14.76, 2);
    const sharp = weirFlow(CRESTS[0], 1, 0.5, 0.25);
    expect(sharp.mu).toBeCloseTo(0.651, 6);
    expect(sharp.discharge).toBeCloseTo(0.2403, 3);
  });
});
