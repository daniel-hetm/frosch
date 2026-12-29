/**
 * A plane frame of nodes and members. All functions return a new frame and leave the old one alone,
 * so undo only has to keep the old ones. x goes right, y goes up, in m.
 */
export type Support = 'none' | 'fixed' | 'pinned' | 'roller' | 'roller-vertical';

export type FrameNode = {
  id: number;
  x: number;
  y: number;
  support: Support;
  /** Loads: kN to the right, kN downwards, kNm counterclockwise. */
  fx: number;
  fy: number;
  moment: number;
};

export type Section = {
  name: string;
  /** Elastic modulus, N/mm² */
  e: number;
  /** Area, cm² */
  a: number;
  /** Second moment of area, cm⁴ */
  i: number;
  /** Section modulus, cm³ */
  w: number;
};

export type Member = {
  id: number;
  from: number;
  to: number;
  /** Hinges at the ends, which do not transfer a bending moment. */
  hingeFrom: boolean;
  hingeTo: boolean;
  /** Even load along the member, kN/m: downwards, or across the member. */
  load: number;
  loadAcross: boolean;
  section: Section;
};

export type Frame = { nodes: FrameNode[]; members: Member[] };

export const SECTIONS: Section[] = [
  { name: 'IPE 100', e: 210_000, a: 10.3, i: 171, w: 34.2 },
  { name: 'IPE 200', e: 210_000, a: 28.5, i: 1943, w: 194 },
  { name: 'IPE 300', e: 210_000, a: 53.8, i: 8356, w: 557 },
  { name: 'HEA 200', e: 210_000, a: 53.8, i: 3692, w: 389 },
  { name: 'HEB 200', e: 210_000, a: 78.1, i: 5696, w: 570 },
  { name: 'Timber C24 10/20', e: 11_000, a: 200, i: 6667, w: 667 },
  { name: 'Concrete C30/37 30/50', e: 33_000, a: 1500, i: 312_500, w: 12_500 },
];
export const DEFAULT_SECTION = SECTIONS[1];

export const EMPTY: Frame = { nodes: [], members: [] };
const NEAR = 1e-6;

export const nodeById = (frame: Frame, id: number) => frame.nodes.find((node) => node.id === id)!;
export const nodeAt = (frame: Frame, x: number, y: number) =>
  frame.nodes.find((node) => Math.hypot(node.x - x, node.y - y) < NEAR);

const nextId = (items: { id: number }[]) => Math.max(0, ...items.map((item) => item.id)) + 1;

/** Where the point is along the member from 0 to 1, or null if it is not on it. */
function positionOn(frame: Frame, member: Member, x: number, y: number) {
  const a = nodeById(frame, member.from);
  const b = nodeById(frame, member.to);
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const along = ((x - a.x) * (b.x - a.x) + (y - a.y) * (b.y - a.y)) / length;
  const away = Math.abs((x - a.x) * (b.y - a.y) - (y - a.y) * (b.x - a.x)) / length;
  return away < NEAR && along > NEAR && along < length - NEAR ? along / length : null;
}

/** Adds a node, unless there is one. On a member, it splits the member in two. */
export function addNode(frame: Frame, x: number, y: number): Frame {
  if (nodeAt(frame, x, y)) {
    return frame;
  }
  const node: FrameNode = {
    id: nextId(frame.nodes),
    x,
    y,
    support: 'none',
    fx: 0,
    fy: 0,
    moment: 0,
  };
  const members: Member[] = [];
  let id = nextId(frame.members);
  for (const member of frame.members) {
    if (positionOn(frame, member, x, y) === null) {
      members.push(member);
    } else {
      members.push({ ...member, to: node.id, hingeTo: false });
      members.push({ ...member, id: id++, from: node.id, hingeFrom: false });
    }
  }
  return { nodes: [...frame.nodes, node], members };
}

/** Adds a member with its nodes. Nodes on the way split it, so that it is connected to them. */
export function addMember(
  frame: Frame,
  from: { x: number; y: number },
  to: { x: number; y: number },
  section = DEFAULT_SECTION,
): Frame {
  if (Math.hypot(to.x - from.x, to.y - from.y) < NEAR) {
    return frame;
  }
  frame = addNode(addNode(frame, from.x, from.y), to.x, to.y);
  const a = nodeAt(frame, from.x, from.y)!;
  const b = nodeAt(frame, to.x, to.y)!;
  const whole: Member = {
    id: 0,
    from: a.id,
    to: b.id,
    hingeFrom: false,
    hingeTo: false,
    load: 0,
    loadAcross: false,
    section,
  };
  const stops = frame.nodes
    .map((node) => ({ id: node.id, at: positionOn(frame, whole, node.x, node.y) }))
    .filter((stop): stop is { id: number; at: number } => stop.at !== null)
    .sort((p, q) => p.at - q.at)
    .map((stop) => stop.id);
  const path = [a.id, ...stops, b.id];
  const members = [...frame.members];
  for (let i = 1; i < path.length; i++) {
    const [p, q] = [path[i - 1], path[i]];
    const exists = members.some(
      (m) => (m.from === p && m.to === q) || (m.from === q && m.to === p),
    );
    if (!exists) {
      members.push({ ...whole, id: nextId(members), from: p, to: q });
    }
  }
  return { ...frame, members };
}

export const updateNode = (frame: Frame, id: number, change: Partial<FrameNode>): Frame => ({
  ...frame,
  nodes: frame.nodes.map((node) => (node.id === id ? { ...node, ...change } : node)),
});

export const updateMember = (frame: Frame, id: number, change: Partial<Member>): Frame => ({
  ...frame,
  members: frame.members.map((member) => (member.id === id ? { ...member, ...change } : member)),
});

/** Moves a node, unless there is already another one. */
export function moveNode(frame: Frame, id: number, x: number, y: number): Frame {
  return nodeAt(frame, x, y) ? frame : updateNode(frame, id, { x, y });
}

export const membersOf = (frame: Frame, node: number) =>
  frame.members.filter((member) => member.from === node || member.to === node);

/** Turns a node into a hinge between all of its members, or back into a rigid corner. */
export function toggleHinge(frame: Frame, node: number): Frame {
  const hinged = isHinge(frame, node);
  return {
    ...frame,
    members: frame.members.map((member) => ({
      ...member,
      hingeFrom: member.from === node ? !hinged : member.hingeFrom,
      hingeTo: member.to === node ? !hinged : member.hingeTo,
    })),
  };
}

export function isHinge(frame: Frame, node: number) {
  const members = membersOf(frame, node);
  return (
    members.length > 0 &&
    members.every((member) => (member.from === node ? member.hingeFrom : member.hingeTo))
  );
}

export function removeNode(frame: Frame, id: number): Frame {
  const members = frame.members.filter((member) => member.from !== id && member.to !== id);
  return tidy({ nodes: frame.nodes.filter((node) => node.id !== id), members }, frame);
}

export function removeMember(frame: Frame, id: number): Frame {
  return tidy({ ...frame, members: frame.members.filter((member) => member.id !== id) }, frame);
}

/** Removes plain nodes that have just lost their last member. */
function tidy(frame: Frame, before: Frame): Frame {
  return {
    ...frame,
    nodes: frame.nodes.filter(
      (node) =>
        node.support !== 'none' ||
        membersOf(frame, node.id).length > 0 ||
        membersOf(before, node.id).length === 0,
    ),
  };
}

const at = (frame: Frame, x: number, y: number) => nodeAt(frame, x, y)!.id;

function beam(xs: number[], load: number): Frame {
  let frame = EMPTY;
  for (let i = 1; i < xs.length; i++) {
    frame = addMember(frame, { x: xs[i - 1], y: 3 }, { x: xs[i], y: 3 });
  }
  xs.forEach((x, i) => {
    frame = updateNode(frame, at(frame, x, 3), { support: i === 0 ? 'pinned' : 'roller' });
  });
  return { ...frame, members: frame.members.map((member) => ({ ...member, load })) };
}

function portal(): Frame {
  const section = SECTIONS[2];
  let frame = addMember(EMPTY, { x: 2, y: 0 }, { x: 2, y: 4 }, section);
  frame = addMember(frame, { x: 2, y: 4 }, { x: 8, y: 4 }, section);
  frame = addMember(frame, { x: 8, y: 4 }, { x: 8, y: 0 }, section);
  frame = updateNode(frame, at(frame, 2, 0), { support: 'fixed' });
  frame = updateNode(frame, at(frame, 8, 0), { support: 'fixed' });
  frame = updateNode(frame, at(frame, 2, 4), { fx: 10 });
  return updateMember(frame, 2, { load: 12 });
}

function truss(): Frame {
  let frame = EMPTY;
  const lines = [
    [0, 1, 2, 1], [2, 1, 4, 1], [4, 1, 6, 1], [6, 1, 8, 1],
    [2, 3, 4, 3], [4, 3, 6, 3],
    [0, 1, 2, 3], [2, 3, 2, 1], [2, 3, 4, 1], [4, 3, 4, 1], [4, 1, 6, 3], [6, 3, 6, 1], [6, 3, 8, 1],
  ]; // prettier-ignore
  for (const [x1, y1, x2, y2] of lines) {
    frame = addMember(frame, { x: x1, y: y1 }, { x: x2, y: y2 }, SECTIONS[0]);
  }
  for (const node of frame.nodes) {
    frame = toggleHinge(frame, node.id);
  }
  frame = updateNode(frame, at(frame, 0, 1), { support: 'pinned' });
  frame = updateNode(frame, at(frame, 8, 1), { support: 'roller' });
  for (const x of [2, 4, 6]) {
    frame = updateNode(frame, at(frame, x, 1), { fy: 15 });
  }
  return frame;
}

function gerber(): Frame {
  const frame = addNode(beam([0, 4, 9], 8), 5.5, 3);
  return toggleHinge(frame, at(frame, 5.5, 3));
}

export const EXAMPLES: { name: string; frame: Frame }[] = [
  { name: 'Beam over three supports', frame: beam([0, 5, 10], 10) },
  { name: 'Simple beam', frame: beam([0, 6], 10) },
  { name: 'Beam with a hinge', frame: gerber() },
  { name: 'Portal frame', frame: portal() },
  { name: 'Truss', frame: truss() },
];
