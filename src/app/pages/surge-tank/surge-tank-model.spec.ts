import { SurgeSystem, surge } from './surge-tank-model';

describe('surge tank', () => {
  const system: SurgeSystem = {
    length: 5000,
    diameter: 4,
    friction: 0,
    tank: 10,
    discharge: 30,
    head: 300,
    event: 'stop',
  };

  it('swings by v · √(L · A / (g · As)) without friction', () => {
    const { ideal, highest, lowest, period, levels } = surge(system);
    expect(ideal).toBeCloseTo(21.6, 1);
    expect(highest).toBeCloseTo(ideal, 1);
    expect(lowest).toBeCloseTo(-ideal, 1);
    expect(period).toBeCloseTo(354.6, 0);
    // Back at the start after a whole period.
    expect(levels[200].y).toBeCloseTo(0, 1);
  });

  it('swings less with friction and comes to rest at the right level', () => {
    const stop = surge({ ...system, friction: 0.015 });
    expect(stop.levels[0].y).toBeCloseTo(-stop.loss, 6);
    expect(stop.highest).toBeLessThan(stop.ideal);
    expect(stop.thoma).toBeCloseTo(11.4, 1);

    // Overshoots the new level after a start. With much friction, it creeps there instead.
    const start = surge({ ...system, friction: 0.015, event: 'start' });
    expect(start.lowest).toBeLessThan(-start.loss);
    const slow = surge({ ...system, friction: 0.1, event: 'start' });
    expect(slow.levels.at(-1)!.y / -slow.loss).toBeCloseTo(1, 2);
  });
});
