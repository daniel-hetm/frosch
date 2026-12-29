import { Section, criticalDepth, depthFor, flow, geometry } from './channel-model';

describe('channel flow', () => {
  const trapezoid: Section = { shape: 'trapezoid', b: 3, m: 1.5 };
  const pipe: Section = { shape: 'circle', d: 1 };

  it('calculates a trapezoid like by hand', () => {
    // A = 1.2 · (3 + 1.5 · 1.2) = 5.76, U = 3 + 2.4 · √3.25 = 7.327, R = 0.7862
    const result = flow(trapezoid, 35, 0.001, 1.2);
    expect(result.area).toBeCloseTo(5.76, 3);
    expect(result.radius).toBeCloseTo(0.7862, 3);
    expect(result.velocity).toBeCloseTo(0.9427, 3);
    expect(result.discharge).toBeCloseTo(5.43, 2);
    expect(result.shear).toBeCloseTo(7.71, 2);
  });

  it('knows half and full pipes', () => {
    expect(geometry(pipe, 0.5).area).toBeCloseTo(Math.PI / 8, 6);
    expect(geometry(pipe, 1).perimeter).toBeCloseTo(Math.PI, 6);
    expect(flow(pipe, 80, 0.01, 1).froude).toBeNull();
    // Same hydraulic radius, so the same velocity.
    expect(flow(pipe, 80, 0.01, 0.5).velocity).toBeCloseTo(flow(pipe, 80, 0.01, 1).velocity, 6);
  });

  it('finds the depth for a discharge', () => {
    for (const section of [trapezoid, pipe]) {
      const { discharge } = flow(section, 50, 0.002, 0.6);
      expect(depthFor(section, 50, 0.002, discharge)).toBeCloseTo(0.6, 6);
    }
    expect(depthFor(pipe, 50, 0.002, 100)).toBeNull();
  });

  it('finds the critical depth of a rectangle: ∛(q² / g)', () => {
    const rectangle: Section = { shape: 'trapezoid', b: 2, m: 0 };
    expect(criticalDepth(rectangle, 6)).toBeCloseTo(Math.cbrt(9 / 9.81), 6);
  });
});
