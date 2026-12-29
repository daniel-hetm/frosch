import { bisect } from '../../utils/format';

const G = 9.81;

export type Section =
  /** Bottom width b in m and slope of the banks 1 : m, also for rectangles and triangles. */
  | { shape: 'trapezoid'; b: number; m: number }
  /** Pipe with the inner diameter d in m. */
  | { shape: 'circle'; d: number };

/** Water-filled area, wetted perimeter and width of the surface. */
export function geometry(section: Section, h: number) {
  if (section.shape === 'trapezoid') {
    const { b, m } = section;
    return {
      area: h * (b + m * h),
      perimeter: b + 2 * h * Math.sqrt(1 + m * m),
      surface: b + 2 * m * h,
    };
  }
  const { d } = section;
  const angle = 2 * Math.acos(Math.max(-1, Math.min(1, 1 - (2 * h) / d)));
  return {
    area: ((d * d) / 8) * (angle - Math.sin(angle)),
    perimeter: (d * angle) / 2,
    surface: d * Math.sin(angle / 2),
  };
}

/** Gauckler-Manning-Strickler: v = kst · R^(2/3) · I^(1/2), with the slope I without unit. */
export function flow(section: Section, kst: number, slope: number, h: number) {
  const { area, perimeter, surface } = geometry(section, h);
  const radius = perimeter > 0 ? area / perimeter : 0;
  const velocity = kst * radius ** (2 / 3) * Math.sqrt(slope);
  return {
    area,
    perimeter,
    radius,
    velocity,
    discharge: velocity * area,
    /** None for a full pipe, which has no surface. */
    froude: surface > 1e-6 * perimeter ? velocity / Math.sqrt((G * area) / surface) : null,
    /** N/m² */
    shear: 1000 * G * radius * slope,
  };
}

/** Water depth for a discharge, or null if it does not fit through the pipe. */
export function depthFor(section: Section, kst: number, slope: number, discharge: number) {
  const at = (h: number) => flow(section, kst, slope, h).discharge;
  if (section.shape === 'circle') {
    // A pipe carries the most at 94 % depth. Above that, more wall slows down the water.
    const best = 0.938 * section.d;
    return at(best) < discharge ? null : bisect(at, discharge, 0, best);
  }
  return bisect(at, discharge, 0, upperBound(at, discharge));
}

/** Depth with a Froude number of 1. */
export function criticalDepth(section: Section, discharge: number) {
  // Rises with h: the discharge that would be critical at this depth.
  const at = (h: number) => {
    const { area, surface } = geometry(section, h);
    return surface > 0 ? Math.sqrt((G * area ** 3) / surface) : Infinity;
  };
  const top = section.shape === 'circle' ? section.d : upperBound(at, discharge);
  return bisect(at, discharge, 0, top);
}

function upperBound(f: (h: number) => number, target: number) {
  let h = 1;
  while (f(h) < target && h < 1e6) {
    h *= 2;
  }
  return h;
}
