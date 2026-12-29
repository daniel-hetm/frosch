import {
  EMPTY,
  EXAMPLES,
  Frame,
  SECTIONS,
  addMember,
  addNode,
  membersOf,
  nodeAt,
  removeMember,
  toggleHinge,
  updateMember,
  updateNode,
} from './frame-model';
import { Sample, solve } from './frame-solver';

describe('frame solver', () => {
  const example = (name: string) => EXAMPLES.find((e) => e.name === name)!.frame;
  const forces = (frame: Frame) => solve(frame)!.forces!;
  const extreme = (samples: Sample[], key: 'm' | 'v' | 'n' | 'dy') =>
    samples.reduce((best, s) => (Math.abs(s[key]) > Math.abs(best) ? s[key] : best), 0);
  /** IPE 200 in kNm² */
  const EI = 210e6 * 1943e-8;
  const id = (frame: Frame, x: number, y: number) => nodeAt(frame, x, y)!.id;

  /** Sum of all loads and reactions must be zero, also for moments around the origin. */
  function expectBalance(frame: Frame) {
    let [x, y, m] = [0, 0, 0];
    const add = (px: number, py: number, fx: number, fy: number) => {
      x += fx;
      y += fy;
      m += px * fy - py * fx;
    };
    const { reactions, members } = forces(frame);
    for (const r of reactions) {
      const node = frame.nodes.find((n) => n.id === r.node)!;
      add(node.x, node.y, r.x, r.y);
      m += r.moment;
    }
    for (const node of frame.nodes) {
      add(node.x, node.y, node.fx, -node.fy);
      m += node.moment;
    }
    for (const member of frame.members) {
      const { length, samples, cos, sin } = members.find((r) => r.id === member.id)!;
      const total = member.load * length;
      const middle = {
        x: (samples[0].x + samples.at(-1)!.x) / 2,
        y: (samples[0].y + samples.at(-1)!.y) / 2,
      };
      add(
        middle.x,
        middle.y,
        member.loadAcross ? total * sin : 0,
        member.loadAcross ? -total * cos : -total,
      );
    }
    for (const sum of [x, y, m]) {
      expect(sum).toBeCloseTo(0, 5);
    }
  }

  it('solves a simple beam: qL²/8 and 5qL⁴/(384EI)', () => {
    const { degree, forces } = solve(example('Simple beam'))!;
    expect(degree).toBe(0);
    const { samples, stress } = forces!.members[0];
    expect(extreme(samples, 'm')).toBeCloseTo(45, 6);
    expect(extreme(samples, 'v')).toBeCloseTo(30, 6);
    expect(extreme(samples, 'dy')).toBeCloseTo((-5 * 10 * 6 ** 4) / (384 * EI), 8);
    expect(stress).toBeCloseTo(45_000 / 194, 3);
    expect(forces!.reactions.map((r) => Math.round(r.y))).toEqual([30, 30]);
  });

  it('solves an indeterminate beam: -qL²/8 at the middle support, 1.25qL there', () => {
    const { degree, forces } = solve(example('Beam over three supports'))!;
    expect(degree).toBe(1);
    expect(extreme(forces!.members[0].samples, 'm')).toBeCloseTo(-31.25, 5);
    expect(forces!.reactions[1].y).toBeCloseTo(62.5, 5);
  });

  it('solves a cantilever with a force, in any direction', () => {
    for (const [x, y] of [
      [4, 0],
      [-4, 0],
    ]) {
      let frame = addMember(EMPTY, { x: 0, y: 0 }, { x, y });
      frame = updateNode(frame, id(frame, 0, 0), { support: 'fixed' });
      frame = updateNode(frame, id(frame, x, y), { fy: 5 });
      const { members, reactions } = forces(frame);
      expect(extreme(members[0].samples, 'm')).toBeCloseTo(-20, 6);
      expect(extreme(members[0].samples, 'dy')).toBeCloseTo((-5 * 64) / (3 * EI), 8);
      expect(reactions[0].moment).toBeCloseTo(5 * x, 6);
    }
  });

  it('has no moment at hinges', () => {
    const frame = example('Beam with a hinge');
    const { degree, forces } = solve(frame)!;
    expect(degree).toBe(0);
    const joint = id(frame, 5.5, 3);
    for (const member of membersOf(frame, joint)) {
      const { samples } = forces!.members.find((m) => m.id === member.id)!;
      expect((member.from === joint ? samples[0] : samples.at(-1)!).m).toBeCloseTo(0, 6);
    }
    expectBalance(frame);
  });

  it('solves a truss with normal forces only', () => {
    const { degree, forces } = solve(example('Truss'))!;
    expect(degree).toBe(0);
    for (const { samples } of forces!.members) {
      expect(extreme(samples, 'm')).toBeCloseTo(0, 6);
    }
    // Ritter cut: 22.5 kN · 4 m - 15 kN · 2 m = 60 kNm, over 2 m of height
    const top = forces!.members.find((m) => m.samples.every((s) => s.y === 3))!;
    expect(top.samples[0].n).toBeCloseTo(-30, 5);
  });

  it('keeps every example in balance', () => {
    for (const { frame } of EXAMPLES) {
      expectBalance(frame);
    }
    const slanted = EXAMPLES[3].frame;
    expect(solve(slanted)!.degree).toBe(3);
    expectBalance(
      updateMember(updateMember(slanted, 1, { load: 7, loadAcross: true }), 3, { load: 3 }),
    );
  });

  it('does not depend on extra nodes', () => {
    const plain = forces(example('Portal frame')).reactions;
    const split = forces(addNode(addNode(example('Portal frame'), 5, 4), 2, 1.3)).reactions;
    plain.forEach((reaction, i) => {
      expect(split[i].x).toBeCloseTo(reaction.x, 5);
      expect(split[i].moment).toBeCloseTo(reaction.moment, 5);
    });
  });

  it('notices frames that can move', () => {
    const beam = example('Simple beam');
    expect(solve(EMPTY)).toBeNull();
    expect(solve(updateNode(beam, 1, { support: 'roller' }))!.forces).toBeNull();
    // A hinge in the middle of a simple beam
    const split = addNode(beam, 3, 3);
    const broken = solve(toggleHinge(split, id(split, 3, 3)))!;
    expect(broken.degree).toBe(-1);
    expect(broken.forces).toBeNull();
    // A truss without one of its diagonals
    const truss = example('Truss');
    const diagonal = truss.members.find(
      (m) => m.from === id(truss, 2, 3) && m.to === id(truss, 4, 1),
    )!;
    expect(solve(removeMember(truss, diagonal.id))!.forces).toBeNull();
  });

  it('connects members to the nodes on their way', () => {
    let frame = addMember(EMPTY, { x: 0, y: 0 }, { x: 0, y: 2 }, SECTIONS[0]);
    frame = addMember(frame, { x: -2, y: 1 }, { x: 0, y: 1 });
    expect(frame.members.length).toBe(3);
    frame = addMember(frame, { x: -4, y: 1 }, { x: 2, y: 1 });
    expect(frame.members.length).toBe(5);
    expect(membersOf(frame, id(frame, 0, 1)).length).toBe(4);
  });
});
