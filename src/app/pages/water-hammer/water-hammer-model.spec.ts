import { Penstock, simulate, waterHammer } from './water-hammer-model';

describe('water hammer', () => {
  const pipe: Penstock = {
    length: 500,
    diameter: 1.5,
    wall: 20,
    modulus: 210_000,
    discharge: 8,
    head: 300,
    closing: 0.1,
    friction: 0,
  };

  it('knows the speed of the wave and its reflection time', () => {
    const { waveSpeed, reflection } = waterHammer(pipe);
    expect(waveSpeed).toBeCloseTo(1095.4, 0); // √(2.1e6 / 1.75)
    expect(reflection).toBeCloseTo(0.913, 3);
  });

  it('simulates the pressure of Joukowsky for a fast closing', () => {
    const { fast, joukowsky } = waterHammer(pipe);
    expect(fast).toBeTrue();
    expect(joukowsky).toBeCloseTo(505.5, 0);
    expect(simulate(pipe).rise).toBeCloseTo(joukowsky, 3);
  });

  it('simulates the pressure of Michaud for a slow closing', () => {
    const slow = { ...pipe, closing: 4 };
    const { fast, estimate } = waterHammer(slow);
    expect(fast).toBeFalse();
    expect(estimate).toBeCloseTo(115.4, 0);
    expect(simulate(slow).rise / estimate).toBeCloseTo(1, 1);
  });

  it('warns of vapour only when the pressure gets that low', () => {
    expect(simulate(pipe).vapour).toBeTrue();
    expect(simulate({ ...pipe, closing: 60 }).vapour).toBeFalse();
  });
});
