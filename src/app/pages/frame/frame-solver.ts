import { Frame, Member, membersOf, nodeById } from './frame-model';

/** Forces in kN and kNm, displacements in m. */
export type Sample = {
  /** Distance from the start of the member, m */
  s: number;
  /** Place on the unloaded member */
  x: number;
  y: number;
  /** Normal force, tension is positive */
  n: number;
  /** Shear force */
  v: number;
  /** Bending moment, positive with tension at the lower side */
  m: number;
  /** Displacement */
  dx: number;
  dy: number;
};

export type MemberResult = {
  id: number;
  length: number;
  /** Direction from the left (or lower) end to the other one. */
  cos: number;
  sin: number;
  samples: Sample[];
  /** Largest stress from normal force and bending, N/mm² */
  stress: number;
};

export type Reaction = { node: number; x: number; y: number; moment: number };

export type Solution = {
  /** Number of supernumerary forces: 0 is statically determinate, more is indeterminate. */
  degree: number;
  /** null if parts of the frame can move freely. */
  forces: { members: MemberResult[]; reactions: Reaction[] } | null;
};

const PARTS = 24;
/** What remains of a stiffness that should be zero, from rounding. */
const SINGULAR = 1e-11;

/** Direct stiffness method for small displacements, with Euler-Bernoulli beams. */
export function solve(frame: Frame): Solution | null {
  // Nodes without a member do not take part.
  const nodes = frame.nodes.filter((node) => membersOf(frame, node.id).length > 0);
  if (nodes.length === 0) {
    return null;
  }
  const index = new Map(nodes.map((node, i) => [node.id, i]));
  const size = nodes.length * 3;
  const stiffness = Array.from({ length: size }, () => new Array<number>(size).fill(0));
  const load = new Array<number>(size).fill(0);
  const held = new Array<boolean>(size).fill(false);

  let reactions = 0;
  let releases = 0;
  let loose = false;
  nodes.forEach((node, i) => {
    const blocks = {
      none: [false, false, false],
      fixed: [true, true, true],
      pinned: [true, true, false],
      roller: [false, true, false],
      'roller-vertical': [true, false, false],
    }[node.support];
    blocks.forEach((blocked, k) => (held[3 * i + k] = blocked));
    reactions += blocks.filter(Boolean).length;
    load[3 * i] = node.fx;
    load[3 * i + 1] = -node.fy;
    load[3 * i + 2] = node.moment;

    const ends = membersOf(frame, node.id).map((m) =>
      m.from === node.id ? m.hingeFrom : m.hingeTo,
    );
    releases += ends.filter(Boolean).length;
    if (ends.every(Boolean) && !blocks[2]) {
      // Nothing holds the rotation of the node itself, but it does not matter either.
      releases--;
      held[3 * i + 2] = true;
      loose ||= node.moment !== 0;
    }
  });
  const degree = reactions + 3 * frame.members.length - 3 * nodes.length - releases;

  const beams = frame.members.map((member) => prepare(frame, member));
  for (const beam of beams) {
    const places = [beam.a, beam.b].flatMap((id) => [0, 1, 2].map((k) => 3 * index.get(id)! + k));
    const global = multiply(transpose(beam.turn), multiply(beam.k, beam.turn));
    const forces = apply(transpose(beam.turn), beam.f);
    places.forEach((row, r) => {
      load[row] += forces[r];
      places.forEach((column, c) => (stiffness[row][column] += global[r][c]));
    });
  }

  const free = held.flatMap((isHeld, i) => (isHeld ? [] : [i]));
  const solved = loose
    ? null
    : eliminate(
        free.map((row) => free.map((column) => stiffness[row][column])),
        free.map((row) => load[row]),
      );
  if (!solved) {
    return { degree, forces: null };
  }
  const moved = new Array<number>(size).fill(0);
  free.forEach((place, i) => (moved[place] = solved[i]));

  return {
    degree,
    forces: {
      members: beams.map((beam) => {
        const places = [beam.a, beam.b].flatMap((id) => {
          const i = 3 * index.get(id)!;
          return [moved[i], moved[i + 1], moved[i + 2]];
        });
        return evaluate(beam, apply(beam.turn, places));
      }),
      reactions: nodes.flatMap((node, i) => {
        if (node.support === 'none') {
          return [];
        }
        const [x, y, moment] = [0, 1, 2].map((k) => {
          const row = 3 * i + k;
          const sum = stiffness[row].reduce((total, value, j) => total + value * moved[j], 0);
          return held[row] && !(k === 2 && node.support !== 'fixed') ? sum - load[row] : 0;
        });
        return [{ node: node.id, x, y, moment }];
      }),
    },
  };
}

/** A member in its own coordinates: along it, across it, and rotation, for both ends. */
type Beam = ReturnType<typeof prepare>;

function prepare(frame: Frame, member: Member) {
  let [start, end] = [nodeById(frame, member.from), nodeById(frame, member.to)];
  let [hingeA, hingeB] = [member.hingeFrom, member.hingeTo];
  // Always from left to right, so that signs do not depend on how it was drawn.
  if (end.x < start.x - 1e-9 || (Math.abs(end.x - start.x) < 1e-9 && end.y < start.y)) {
    [start, end] = [end, start];
    [hingeA, hingeB] = [hingeB, hingeA];
  }
  const length = Math.hypot(end.x - start.x, end.y - start.y);
  const cos = (end.x - start.x) / length;
  const sin = (end.y - start.y) / length;
  const { e, a, i, w } = member.section;
  const ea = e * 1000 * a * 1e-4;
  const ei = e * 1000 * i * 1e-8;
  /** Load along and across the member, kN/m */
  const along = member.loadAcross ? 0 : -member.load * sin;
  const across = member.loadAcross ? -member.load : -member.load * cos;

  const n = ea / length;
  const [k3, k2, k1] = [(12 * ei) / length ** 3, (6 * ei) / length ** 2, (2 * ei) / length];
  const rigidK = [
    [n, 0, 0, -n, 0, 0],
    [0, k3, k2, 0, -k3, k2],
    [0, k2, 2 * k1, 0, -k2, k1],
    [-n, 0, 0, n, 0, 0],
    [0, -k3, -k2, 0, k3, -k2],
    [0, k2, k1, 0, -k2, 2 * k1],
  ];
  const half = length / 2;
  const rigidF = [
    along * half,
    across * half,
    (across * length ** 2) / 12,
    along * half,
    across * half,
    (-across * length ** 2) / 12,
  ];
  const k = rigidK.map((row) => [...row]);
  const f = [...rigidF];
  // Eliminates the rotation at a hinge, which is free of any moment.
  for (const hinge of [...(hingeA ? [2] : []), ...(hingeB ? [5] : [])]) {
    const pivot = k[hinge][hinge];
    const row = [...k[hinge]];
    const force = f[hinge];
    for (let r = 0; r < 6; r++) {
      const factor = k[r][hinge] / pivot;
      f[r] -= factor * force;
      for (let c = 0; c < 6; c++) {
        k[r][c] -= factor * row[c];
      }
    }
    for (let j = 0; j < 6; j++) {
      k[hinge][j] = k[j][hinge] = 0;
    }
    f[hinge] = 0;
  }
  const turn = [
    [cos, sin, 0, 0, 0, 0],
    [-sin, cos, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0],
    [0, 0, 0, cos, sin, 0],
    [0, 0, 0, -sin, cos, 0],
    [0, 0, 0, 0, 0, 1],
  ];
  return {
    id: member.id,
    a: start.id,
    b: end.id,
    start,
    length,
    cos,
    sin,
    ea,
    ei,
    area: a,
    modulus: w,
    along,
    across,
    hingeA,
    hingeB,
    rigidK,
    rigidF,
    k,
    f,
    turn,
  };
}

function evaluate(beam: Beam, ends: number[]): MemberResult {
  const { length, along, across, ea, ei, cos, sin } = beam;
  const u = [...ends];
  // The rotation of the member at its hinges, from zero moment there.
  const hinges = [...(beam.hingeA ? [2] : []), ...(beam.hingeB ? [5] : [])];
  if (hinges.length > 0) {
    const rest = (row: number) =>
      beam.rigidF[row] -
      beam.rigidK[row].reduce((sum, k, j) => (hinges.includes(j) ? sum : sum + k * u[j]), 0);
    const rotations = eliminate(
      hinges.map((row) => hinges.map((column) => beam.rigidK[row][column])),
      hinges.map(rest),
    )!;
    hinges.forEach((hinge, i) => (u[hinge] = rotations[i]));
  }
  const force = apply(beam.rigidK, u).map((value, i) => value - beam.rigidF[i]);

  const at = (s: number): Sample => {
    const t = s / length;
    const axial = u[0] * (1 - t) + u[3] * t + (along * s * (length - s)) / (2 * ea);
    const bend =
      u[1] * (1 - 3 * t ** 2 + 2 * t ** 3) +
      u[2] * length * (t - 2 * t ** 2 + t ** 3) +
      u[4] * (3 * t ** 2 - 2 * t ** 3) +
      u[5] * length * (t ** 3 - t ** 2) +
      (across * s ** 2 * (length - s) ** 2) / (24 * ei);
    return {
      s,
      x: beam.start.x + cos * s,
      y: beam.start.y + sin * s,
      n: -force[0] - along * s,
      v: force[1] + across * s,
      m: -force[2] + force[1] * s + (across * s ** 2) / 2,
      dx: axial * cos - bend * sin,
      dy: axial * sin + bend * cos,
    };
  };
  const places = Array.from({ length: PARTS + 1 }, (_, i) => (length * i) / PARTS);
  // The largest moment is where the shear force is zero.
  const peak = across === 0 ? 0 : -force[1] / across;
  if (peak > length * 1e-6 && peak < length * (1 - 1e-6)) {
    places.push(peak);
    places.sort((a, b) => a - b);
  }
  const samples = places.map(at);
  const stress = Math.max(
    // kN/cm² to N/mm²
    ...samples.map((p) => 10 * (Math.abs(p.n) / beam.area + (Math.abs(p.m) * 100) / beam.modulus)),
  );
  return { id: beam.id, length, cos, sin, samples, stress };
}

/** Solves a symmetric system, or returns null if something in it can move without any force. */
function eliminate(matrix: number[][], right: number[]): number[] | null {
  const n = right.length;
  const a = matrix.map((row) => [...row]);
  const b = [...right];
  for (let i = 0; i < n; i++) {
    const pivot = a[i][i];
    if (!(pivot > SINGULAR * matrix[i][i])) {
      return null;
    }
    for (let r = i + 1; r < n; r++) {
      const factor = a[r][i] / pivot;
      if (factor !== 0) {
        for (let c = i; c < n; c++) {
          a[r][c] -= factor * a[i][c];
        }
        b[r] -= factor * b[i];
      }
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let c = i + 1; c < n; c++) {
      sum -= a[i][c] * x[c];
    }
    x[i] = sum / a[i][i];
  }
  return x;
}

const transpose = (a: number[][]) => a[0].map((_, c) => a.map((row) => row[c]));
const apply = (a: number[][], x: number[]) =>
  a.map((row) => row.reduce((sum, value, i) => sum + value * x[i], 0));
const multiply = (a: number[][], b: number[][]) => {
  const columns = transpose(b);
  return a.map((row) => columns.map((c) => row.reduce((sum, value, i) => sum + value * c[i], 0)));
};
