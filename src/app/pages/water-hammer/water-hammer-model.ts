/** Water hammer in a pressure pipe that falls evenly from a reservoir to a valve. */
export type Penstock = {
  /** m */
  length: number;
  /** Inner diameter, m */
  diameter: number;
  /** Wall thickness, mm */
  wall: number;
  /** Elastic modulus of the wall, N/mm² */
  modulus: number;
  /** m³/s */
  discharge: number;
  /** Height of the reservoir above the valve, m */
  head: number;
  /** Closing time of the valve, s */
  closing: number;
  /** Friction factor of Darcy and Weisbach */
  friction: number;
};

export const G = 9.81;
const DENSITY = 1000;
const BULK_MODULUS = 2.1e9;
/** Pressure head at which water boils, m */
const VAPOUR = -10;
const MAX_FRAMES = 900;

export function waterHammer(pipe: Penstock) {
  const area = (Math.PI * pipe.diameter ** 2) / 4;
  const velocity = pipe.discharge / area;
  const elasticity = (BULK_MODULUS * pipe.diameter) / (pipe.modulus * 1e6 * (pipe.wall / 1000));
  const waveSpeed = Math.sqrt(BULK_MODULUS / DENSITY / (1 + elasticity));
  /** The time in which the wave gets to the reservoir and back. */
  const reflection = (2 * pipe.length) / waveSpeed;
  const joukowsky = (waveSpeed * velocity) / G;
  const fast = pipe.closing <= reflection;
  /** Estimate by hand, in m: Joukowsky for a fast closing, Michaud for a slow one. */
  const estimate = fast ? joukowsky : (2 * pipe.length * velocity) / (G * pipe.closing);
  const loss = ((pipe.friction * pipe.length) / pipe.diameter) * (velocity ** 2 / (2 * G));
  return { velocity, waveSpeed, reflection, joukowsky, fast, estimate, loss };
}

/**
 * Method of characteristics. The flow at the valve decreases evenly to zero.
 * All heads are in m above the valve.
 */
export function simulate(pipe: Penstock) {
  const { velocity, waveSpeed, reflection, loss } = waterHammer(pipe);
  // Very slow closings need many steps, a coarser grid is enough for them.
  const reaches = pipe.closing > 50 * reflection ? 10 : 40;
  const dx = pipe.length / reaches;
  const dt = dx / waveSpeed;
  const duration = pipe.closing + 5 * reflection;
  const steps = Math.ceil(duration / dt);
  const every = Math.ceil(steps / MAX_FRAMES);
  const b = waveSpeed / G;
  const r = (pipe.friction * dx) / (2 * G * pipe.diameter);

  let heads = Array.from({ length: reaches + 1 }, (_, i) => pipe.head - (loss * i) / reaches);
  let speeds = heads.map(() => velocity);
  const highest = [...heads];
  const lowest = [...heads];
  const frames = [{ time: 0, heads }];

  for (let step = 1; step <= steps; step++) {
    const time = step * dt;
    const nextHeads = new Array<number>(reaches + 1);
    const nextSpeeds = new Array<number>(reaches + 1);
    /** From the upstream neighbour, and from the downstream one. */
    const plus = (i: number) => heads[i] + speeds[i] * (b - r * Math.abs(speeds[i]));
    const minus = (i: number) => heads[i] - speeds[i] * (b - r * Math.abs(speeds[i]));
    for (let i = 1; i < reaches; i++) {
      nextHeads[i] = (plus(i - 1) + minus(i + 1)) / 2;
      nextSpeeds[i] = (plus(i - 1) - minus(i + 1)) / (2 * b);
    }
    nextHeads[0] = pipe.head;
    nextSpeeds[0] = (pipe.head - minus(1)) / b;
    nextSpeeds[reaches] = time >= pipe.closing ? 0 : velocity * (1 - time / pipe.closing);
    nextHeads[reaches] = plus(reaches - 1) - b * nextSpeeds[reaches];
    heads = nextHeads;
    speeds = nextSpeeds;
    heads.forEach((head, i) => {
      highest[i] = Math.max(highest[i], head);
      lowest[i] = Math.min(lowest[i], head);
    });
    if (step % every === 0) {
      frames.push({ time, heads });
    }
  }

  const max = highest[reaches];
  return {
    frames,
    highest,
    lowest,
    max,
    rise: max - pipe.head,
    /** Hoop stress in the wall next to the valve, N/mm² */
    stress: (DENSITY * G * max * pipe.diameter) / (2 * (pipe.wall / 1000)) / 1e6,
    /** The pipe lies higher towards the reservoir, so there the pressure drops first. */
    vapour: lowest.some((head, i) => head - pipe.head * (1 - i / reaches) < VAPOUR),
  };
}
