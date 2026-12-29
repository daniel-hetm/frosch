/** Mass oscillation between a reservoir and a surge tank at the end of a pressure tunnel. */
export type SurgeSystem = {
  /** Tunnel length, m */
  length: number;
  /** Tunnel diameter, m */
  diameter: number;
  /** Friction factor of Darcy and Weisbach */
  friction: number;
  /** Tank diameter, m */
  tank: number;
  /** Discharge of the turbines, m³/s */
  discharge: number;
  /** Head between the reservoir and the turbines, m */
  head: number;
  event: 'stop' | 'start';
};

const G = 9.81;
const STEPS_PER_PERIOD = 200;
const PERIODS = 4;

export function surge(system: SurgeSystem) {
  const tunnelArea = (Math.PI * system.diameter ** 2) / 4;
  const tankArea = (Math.PI * system.tank ** 2) / 4;
  const velocity = system.discharge / tunnelArea;
  /** Head loss = lossFactor · v² */
  const lossFactor = (system.friction * system.length) / system.diameter / (2 * G);
  const loss = lossFactor * velocity ** 2;
  /** Highest swing without friction, m */
  const ideal = velocity * Math.sqrt((system.length * tunnelArea) / (G * tankArea));
  const period = 2 * Math.PI * Math.sqrt((system.length * tankArea) / (G * tunnelArea));
  /** Smallest tank area with a stable water level under turbine control (Thoma), m² */
  const thoma =
    lossFactor > 0 && system.head > loss
      ? (system.length * tunnelArea) / (2 * G * lossFactor * (system.head - loss))
      : null;

  const outflow = system.event === 'stop' ? 0 : system.discharge;
  // Level z above the reservoir and velocity v in the tunnel.
  const slope = (z: number, v: number) => ({
    dz: (tunnelArea * v - outflow) / tankArea,
    dv: (G / system.length) * (-z - lossFactor * v * Math.abs(v)),
  });
  let z = system.event === 'stop' ? -loss : 0;
  let v = system.event === 'stop' ? velocity : 0;
  const dt = period / STEPS_PER_PERIOD;
  const levels = [{ x: 0, y: z }];
  for (let step = 1; step <= PERIODS * STEPS_PER_PERIOD; step++) {
    // Runge-Kutta
    const a = slope(z, v);
    const b = slope(z + (a.dz * dt) / 2, v + (a.dv * dt) / 2);
    const c = slope(z + (b.dz * dt) / 2, v + (b.dv * dt) / 2);
    const d = slope(z + c.dz * dt, v + c.dv * dt);
    z += ((a.dz + 2 * b.dz + 2 * c.dz + d.dz) * dt) / 6;
    v += ((a.dv + 2 * b.dv + 2 * c.dv + d.dv) * dt) / 6;
    levels.push({ x: step * dt, y: z });
  }
  const heights = levels.map((level) => level.y);
  return {
    velocity,
    loss,
    ideal,
    period,
    tankArea,
    thoma,
    levels,
    highest: Math.max(...heights),
    lowest: Math.min(...heights),
  };
}
