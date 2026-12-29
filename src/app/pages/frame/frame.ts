import {
  Component,
  ElementRef,
  OnDestroy,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { round } from '../../utils/format';
import {
  EMPTY,
  EXAMPLES,
  Frame,
  FrameNode,
  Member,
  SECTIONS,
  Section,
  Support,
  addMember,
  addNode,
  isHinge,
  membersOf,
  moveNode,
  nodeAt,
  nodeById,
  removeMember,
  removeNode,
  toggleHinge,
  updateMember,
  updateNode,
} from './frame-model';
import { MemberResult, Sample, solve } from './frame-solver';

type Tool =
  | 'select'
  | 'member'
  | 'pinned'
  | 'roller'
  | 'roller-vertical'
  | 'fixed'
  | 'hinge'
  | 'force'
  | 'load'
  | 'delete';
type View = 'loads' | 'bend' | 'm' | 'v' | 'n';
type Selection = { kind: 'node' | 'member'; id: number } | null;
type Place = { x: number; y: number };
type Label = { x: number; y: number; text: string };

const STORAGE_KEY = 'frosch.frame';
/** Size of a grid square on the screen, px */
const CELL = 40;
const ROWS = 14;
/** Squares to the left of and below the origin */
const ORIGIN = { x: 2, y: 3 };
/** Size of the largest value in a diagram, px */
const DIAGRAM = 60;
/** Normal forces are smaller, or those of a truss would cover each other. */
const NORMAL_DIAGRAM = 24;
const NODE_REACH = 16;
const MEMBER_REACH = 12;

@Component({
  selector: 'app-frame',
  imports: [MatButton, MatButtonToggleModule],
  templateUrl: './frame.html',
  styleUrl: './frame.sass',
  host: { '(document:keydown)': 'key($event)' },
})
export class FramePage implements OnDestroy {
  private readonly svg = viewChild.required<ElementRef<SVGSVGElement>>('drawing');
  protected readonly round = round;
  protected readonly examples = EXAMPLES;
  protected readonly sections = SECTIONS;

  protected readonly toolGroups: {
    name: string;
    tools: { id: Tool; label: string; help: string }[];
  }[] = [
    {
      name: 'Draw',
      tools: [
        {
          id: 'select',
          label: 'Select',
          help: 'Click a node or member to change it. Drag nodes to move them.',
        },
        { id: 'member', label: 'Member', help: 'Drag from one point to another to draw a member.' },
        { id: 'hinge', label: 'Hinge', help: 'Click a node to turn it into a hinge or back.' },
        { id: 'delete', label: 'Delete', help: 'Click a node or member to remove it.' },
      ],
    },
    {
      name: 'Supports',
      tools: [
        {
          id: 'pinned',
          label: 'Pinned',
          help: 'Click where a pinned support should be: it holds in both directions.',
        },
        {
          id: 'roller',
          label: 'Roller',
          help: 'Click where a roller should be: it rolls sideways and only holds vertically.',
        },
        {
          id: 'roller-vertical',
          label: 'Vertical roller',
          help: 'Click where a vertical roller should be: it rolls up and down and only holds horizontally.',
        },
        {
          id: 'fixed',
          label: 'Fixed',
          help: 'Click where a fixed support should be: it also holds the rotation.',
        },
      ],
    },
    {
      name: 'Loads',
      tools: [
        {
          id: 'force',
          label: 'Force',
          help: 'Click a node or member to load it with 10 kN. Change the force below.',
        },
        {
          id: 'load',
          label: 'Line load',
          help: 'Click a member to load it with 5 kN/m. Change the load below.',
        },
      ],
    },
  ];
  protected readonly views: { id: View; label: string }[] = [
    { id: 'loads', label: 'Loads' },
    { id: 'bend', label: 'Bending' },
    { id: 'm', label: 'M' },
    { id: 'v', label: 'V' },
    { id: 'n', label: 'N' },
  ];
  protected readonly supports: { id: Support; label: string }[] = [
    { id: 'none', label: 'none' },
    { id: 'pinned', label: 'pinned' },
    { id: 'roller', label: 'roller' },
    { id: 'roller-vertical', label: 'vertical roller' },
    { id: 'fixed', label: 'fixed' },
  ];

  protected readonly tool = signal<Tool>('member');
  protected readonly view = signal<View>('m');
  /** Metres per square */
  protected readonly grid = signal(0.5);
  protected readonly frame = signal<Frame>(load() ?? EXAMPLES[0].frame);
  protected readonly past = signal<Frame[]>([]);
  protected readonly selection = signal<Selection>(null);
  /** The member that is being drawn */
  protected readonly draft = signal<{ from: Place; to: Place } | null>(null);
  private dragged: { id: number; saved: boolean } | null = null;

  protected readonly help = computed(
    () => this.toolGroups.flatMap((group) => group.tools).find((t) => t.id === this.tool())!.help,
  );
  protected readonly solution = computed(() => solve(this.frame()));
  protected readonly selectedNode = computed(() => {
    const selection = this.selection();
    return selection?.kind === 'node'
      ? this.frame().nodes.find((node) => node.id === selection.id)
      : undefined;
  });
  protected readonly selectedMember = computed(() => {
    const selection = this.selection();
    return selection?.kind === 'member'
      ? this.frame().members.find((member) => member.id === selection.id)
      : undefined;
  });

  // ---- Drawing: metres to pixels ----

  protected readonly columns = signal(24);
  protected readonly width = computed(() => this.columns() * CELL);
  protected readonly height = ROWS * CELL;
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly observer = new ResizeObserver(([entry]) =>
    this.columns.set(Math.max(8, Math.min(24, Math.floor(entry.contentRect.width / CELL)))),
  );

  private readonly toX = (x: number) => (ORIGIN.x + x / this.grid()) * CELL;
  private readonly toY = (y: number) => (ROWS - ORIGIN.y - y / this.grid()) * CELL;

  protected readonly gridLines = computed(() => ({
    columns: Array.from({ length: this.columns() - 1 }, (_, i) => (i + 1) * CELL),
    rows: Array.from({ length: ROWS - 1 }, (_, i) => (i + 1) * CELL),
  }));

  protected readonly drawnMembers = computed(() =>
    this.frame().members.map((member) => {
      const a = nodeById(this.frame(), member.from);
      const b = nodeById(this.frame(), member.to);
      const [x1, y1, x2, y2] = [this.toX(a.x), this.toY(a.y), this.toX(b.x), this.toY(b.y)];
      const length = Math.hypot(x2 - x1, y2 - y1);
      const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
      const hinges = [
        ...(member.hingeFrom && !isHinge(this.frame(), a.id)
          ? [{ x: x1 + ux * 11, y: y1 + uy * 11 }]
          : []),
        ...(member.hingeTo && !isHinge(this.frame(), b.id)
          ? [{ x: x2 - ux * 11, y: y2 - uy * 11 }]
          : []),
      ];
      return { member, x1, y1, x2, y2, hinges, load: this.drawLoad(member, x1, y1, x2, y2) };
    }),
  );

  protected readonly drawnNodes = computed(() =>
    this.frame().nodes.map((node) => {
      const [x, y] = [this.toX(node.x), this.toY(node.y)];
      const force = Math.hypot(node.fx, node.fy);
      return {
        node,
        x,
        y,
        hinge: isHinge(this.frame(), node.id),
        // A vertical roller stands on the right if there is a member on the left.
        mirrored: membersOf(this.frame(), node.id).some((member) => {
          const other = member.from === node.id ? member.to : member.from;
          return nodeById(this.frame(), other).x < node.x;
        }),
        // The arrow ends at the node and comes from where the force pushes.
        force:
          force > 0
            ? {
                x1: x - (node.fx / force) * 52,
                y1: y - (node.fy / force) * 52,
                x2: x - (node.fx / force) * 9,
                y2: y - (node.fy / force) * 9,
                text: `${round(force)} kN`,
              }
            : null,
        moment: node.moment
          ? `${node.moment > 0 ? '↺' : '↻'} ${round(Math.abs(node.moment))} kNm`
          : '',
      };
    }),
  );

  /** The diagram of the chosen view, or the bent frame. */
  protected readonly diagram = computed(() => {
    const view = this.view();
    const members = this.solution()?.forces?.members;
    if (!members || view === 'loads') {
      return null;
    }
    const size = (sample: Sample) =>
      view === 'bend' ? Math.hypot(sample.dx, sample.dy) : Math.abs(sample[view]);
    const largest = Math.max(...members.flatMap((member) => member.samples.map(size)));
    // Below that, it is only noise from rounding.
    if (largest < (view === 'bend' ? 1e-9 : 1e-6)) {
      return { shapes: [], labels: [], factor: 0 };
    }
    const scale = { bend: 40, m: DIAGRAM, v: DIAGRAM, n: NORMAL_DIAGRAM }[view] / largest;
    const labels = new Map<string, Label>();
    const shapes = members.map((member) => {
      const points = member.samples.map((sample) => this.offset(member, sample, view, scale));
      for (const i of view === 'bend' ? [] : this.labelled(member.samples, view)) {
        const value = member.samples[i][view as 'm' | 'v' | 'n'];
        if (Math.abs(value) > largest * 0.005) {
          const base = { x: this.toX(member.samples[i].x), y: this.toY(member.samples[i].y) };
          const away = Math.hypot(points[i].x - base.x, points[i].y - base.y) || 1;
          const label = {
            x: points[i].x + ((points[i].x - base.x) / away) * 12,
            y: points[i].y + ((points[i].y - base.y) / away) * 12 + 4,
            text: round(value),
          };
          // Members in a row have the same value where they meet.
          labels.set(`${Math.round(label.x / 8)} ${Math.round(label.y / 8)} ${label.text}`, label);
        }
      }
      const line = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const [first, last] = [member.samples[0], member.samples.at(-1)!];
      return {
        id: member.id,
        line,
        area:
          view === 'bend'
            ? ''
            : `${this.toX(first.x)},${this.toY(first.y)} ${line} ${this.toX(last.x)},${this.toY(last.y)}`,
      };
    });
    return {
      shapes,
      labels: [...labels.values()],
      factor: view === 'bend' ? (scale * this.grid()) / CELL : 0,
    };
  });

  private offset(member: MemberResult, sample: Sample, view: View, scale: number): Place {
    const [x, y] = [this.toX(sample.x), this.toY(sample.y)];
    if (view === 'bend') {
      return { x: x + sample.dx * scale, y: y - sample.dy * scale };
    }
    const value = sample[view as 'm' | 'v' | 'n'] * scale;
    // Moments go to the side with tension, which is the lower one if positive. Others go up.
    const side = view === 'm' ? 1 : -1;
    return { x: x + side * member.sin * value, y: y + side * member.cos * value };
  }

  /** Both ends and the largest value in between, if there is one. */
  private labelled(samples: Sample[], view: View) {
    const key = view as 'm' | 'v' | 'n';
    const last = samples.length - 1;
    if (Math.abs(samples[0][key] - samples[last][key]) < 1e-6 && key !== 'm') {
      return [Math.floor(last / 2)];
    }
    // Only a moment has its peak in between, where the shear force changes its sign.
    const peak =
      key === 'm'
        ? samples.findIndex(
            (s, i) => i > 0 && i < last && Math.abs(s.v) < 1e-6 && Math.abs(s.m) > 1e-6,
          )
        : -1;
    return [0, ...(peak > 0 ? [peak] : []), last];
  }

  private drawLoad(member: Member, x1: number, y1: number, x2: number, y2: number) {
    if (member.load === 0) {
      return null;
    }
    // Same direction as in the solver: from left to right, or from bottom to top.
    if (x2 < x1 - 1e-6 || (Math.abs(x2 - x1) < 1e-6 && y2 > y1)) {
      [x1, y1, x2, y2] = [x2, y2, x1, y1];
    }
    const length = Math.hypot(x2 - x1, y2 - y1);
    const direction = member.loadAcross
      ? { x: -(y2 - y1) / length, y: (x2 - x1) / length }
      : { x: 0, y: 1 };
    const sign = Math.sign(member.load);
    const [dx, dy] = [direction.x * sign, direction.y * sign];
    const count = Math.max(2, Math.round(length / 26));
    const arrows = Array.from({ length: count + 1 }, (_, i) => {
      const [x, y] = [x1 + ((x2 - x1) * i) / count, y1 + ((y2 - y1) * i) / count];
      return { x1: x - dx * 28, y1: y - dy * 28, x2: x - dx * 5, y2: y - dy * 5 };
    });
    return {
      arrows,
      text: `${round(Math.abs(member.load))} kN/m`,
      x: (x1 + x2) / 2 - dx * 38,
      y: (y1 + y2) / 2 - dy * 38 + 4,
    };
  }

  // ---- Results ----

  protected readonly summary = computed(() => {
    const forces = this.solution()?.forces;
    if (!forces) {
      return null;
    }
    const samples = forces.members.flatMap((member) => member.samples);
    const largest = (value: (sample: Sample) => number) =>
      samples.reduce((best, s) => (Math.abs(value(s)) > Math.abs(best) ? value(s) : best), 0);
    return {
      m: largest((s) => s.m),
      v: largest((s) => s.v),
      n: largest((s) => s.n),
      bend: largest((s) => Math.hypot(s.dx, s.dy)) * 1000,
      stress: Math.max(...forces.members.map((member) => member.stress)),
      reactions: forces.reactions.map((reaction) => {
        const node = nodeById(this.frame(), reaction.node);
        return { ...reaction, place: `(${round(node.x)}, ${round(node.y)})` };
      }),
    };
  });

  protected readonly selectedResult = computed(() => {
    const member = this.selectedMember();
    const result = this.solution()?.forces?.members.find((m) => m.id === member?.id);
    if (!result) {
      return null;
    }
    const range = (key: 'm' | 'v' | 'n') => {
      const values = result.samples.map((sample) => sample[key]);
      const [low, high] = [round(Math.min(...values)), round(Math.max(...values))];
      return low === high ? low : `${low} … ${high}`;
    };
    return {
      length: result.length,
      stress: result.stress,
      m: range('m'),
      v: range('v'),
      n: range('n'),
    };
  });

  constructor() {
    this.observer.observe(this.host);
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.frame()));
      } catch {
        // Storage may be blocked or full; the frame then lasts until reload.
      }
    });
  }

  ngOnDestroy() {
    this.observer.disconnect();
  }

  // ---- Changes ----

  protected change(frame: Frame) {
    const before = this.frame();
    if (frame !== before) {
      this.past.update((past) => [...past.slice(-99), before]);
      this.frame.set(frame);
    }
  }

  protected undo() {
    const past = this.past();
    if (past.length > 0) {
      this.frame.set(past[past.length - 1]);
      this.past.set(past.slice(0, -1));
      this.selection.set(null);
    }
  }

  protected clear() {
    this.change(EMPTY);
    this.selection.set(null);
    this.tool.set('member');
  }

  protected showExample(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.change(EXAMPLES[Number(select.value)].frame);
    this.selection.set(null);
    this.grid.set(0.5);
    select.value = '';
  }

  protected setNode(node: FrameNode, change: Partial<FrameNode>) {
    this.change(updateNode(this.frame(), node.id, change));
  }

  protected setMember(member: Member, change: Partial<Member>) {
    this.change(updateMember(this.frame(), member.id, change));
  }

  protected setSection(member: Member, name: string) {
    const section = SECTIONS.find((s) => s.name === name) ?? { ...member.section, name: 'Custom' };
    this.setMember(member, { section });
  }

  protected setSectionValue(member: Member, key: 'e' | 'a' | 'i' | 'w', event: Event) {
    const section: Section = { ...member.section, name: 'Custom' };
    section[key] = this.number(event, section[key], 1e-3);
    this.setMember(member, { section });
  }

  protected sectionForAll(member: Member) {
    const { members } = this.frame();
    this.change({
      ...this.frame(),
      members: members.map((m) => ({ ...m, section: member.section })),
    });
  }

  /** The typed number, or the old one if it is not a number or too small. */
  protected number(event: Event, old: number, min = -1e6) {
    const field = event.target as HTMLInputElement;
    const value = field.valueAsNumber;
    if (Number.isFinite(value) && value >= min && value <= 1e9) {
      return value;
    }
    field.value = String(old);
    return old;
  }

  protected remove() {
    const selection = this.selection();
    if (selection) {
      this.change(
        selection.kind === 'node'
          ? removeNode(this.frame(), selection.id)
          : removeMember(this.frame(), selection.id),
      );
      this.selection.set(null);
    }
  }

  protected key(event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    if (target.closest?.('input, select, textarea')) {
      return;
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      this.remove();
    } else if (event.key === 'Escape') {
      this.draft.set(null);
      this.selection.set(null);
    } else if (event.key === 'z' && (event.ctrlKey || event.metaKey) && !event.shiftKey) {
      event.preventDefault();
      this.undo();
    }
  }

  // ---- Pointer ----

  protected down(event: PointerEvent) {
    if (event.button !== 0) {
      return;
    }
    const pixel = this.pixel(event);
    const place = this.snap(pixel);
    const hit = this.hit(pixel);
    const frame = this.frame();
    const tool = this.tool();
    switch (tool) {
      case 'select':
        this.selection.set(hit);
        if (hit?.kind === 'node') {
          this.dragged = { id: hit.id, saved: false };
          this.capture(event);
        }
        break;
      case 'member': {
        const from = hit?.kind === 'node' ? nodeById(frame, hit.id) : place;
        this.draft.set({ from, to: from });
        this.capture(event);
        break;
      }
      case 'pinned':
      case 'roller':
      case 'roller-vertical':
      case 'fixed':
        this.edit(this.target(hit, place), (f, id) => updateNode(f, id, { support: tool }));
        break;
      case 'hinge':
        if (hit) {
          this.edit(this.target(hit, place), toggleHinge);
        }
        break;
      case 'force':
        if (hit) {
          this.edit(this.target(hit, place), (f, id) => {
            const { fx, fy } = nodeById(f, id);
            return fx || fy ? f : updateNode(f, id, { fy: 10 });
          });
        }
        break;
      case 'load':
        if (hit?.kind === 'member') {
          const member = frame.members.find((m) => m.id === hit.id)!;
          if (member.load === 0) {
            this.setMember(member, { load: 5 });
          }
          this.selection.set(hit);
        }
        break;
      case 'delete':
        this.selection.set(hit);
        this.remove();
        break;
    }
  }

  protected move(event: PointerEvent) {
    const pixel = this.pixel(event);
    const draft = this.draft();
    if (draft) {
      const hit = this.hit(pixel);
      const to = hit?.kind === 'node' ? nodeById(this.frame(), hit.id) : this.snap(pixel);
      this.draft.set({ from: draft.from, to });
    } else if (this.dragged) {
      const place = this.snap(pixel);
      const moved = moveNode(this.frame(), this.dragged.id, place.x, place.y);
      // One step to undo for the whole movement.
      if (moved !== this.frame()) {
        if (this.dragged.saved) {
          this.frame.set(moved);
        } else {
          this.change(moved);
          this.dragged.saved = true;
        }
      }
    }
  }

  protected up() {
    const draft = this.draft();
    if (draft) {
      const section = this.selectedMember()?.section ?? this.frame().members.at(-1)?.section;
      this.change(addMember(this.frame(), draft.from, draft.to, section));
      this.draft.set(null);
    }
    this.dragged = null;
  }

  protected cancel() {
    this.draft.set(null);
    this.dragged = null;
  }

  protected readonly draftLine = computed(() => {
    const draft = this.draft();
    return (
      draft && {
        x1: this.toX(draft.from.x),
        y1: this.toY(draft.from.y),
        x2: this.toX(draft.to.x),
        y2: this.toY(draft.to.y),
        text: `${round(Math.hypot(draft.to.x - draft.from.x, draft.to.y - draft.from.y))} m`,
      }
    );
  });

  /** Changes the node at a place, which is added first if necessary. */
  private edit(place: Place, change: (frame: Frame, id: number) => Frame) {
    const frame = addNode(this.frame(), place.x, place.y);
    const { id } = nodeAt(frame, place.x, place.y)!;
    this.change(change(frame, id));
    this.selection.set({ kind: 'node', id });
  }

  /** The hit node, or the nearest place on the hit member, or the grid point. */
  private target(hit: Selection, place: Place): Place {
    if (hit?.kind === 'node') {
      return nodeById(this.frame(), hit.id);
    }
    if (hit?.kind === 'member') {
      const member = this.frame().members.find((m) => m.id === hit.id)!;
      const a = nodeById(this.frame(), member.from);
      const b = nodeById(this.frame(), member.to);
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const t = ((place.x - a.x) * dx + (place.y - a.y) * dy) / (dx * dx + dy * dy);
      const part = Math.max(0, Math.min(1, t));
      return { x: a.x + dx * part, y: a.y + dy * part };
    }
    return place;
  }

  private capture(event: PointerEvent) {
    this.svg().nativeElement.setPointerCapture(event.pointerId);
  }

  private pixel(event: PointerEvent): Place {
    const box = this.svg().nativeElement.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * this.width(),
      y: ((event.clientY - box.top) / box.height) * this.height,
    };
  }

  private snap(pixel: Place): Place {
    const column = Math.max(0, Math.min(this.columns(), Math.round(pixel.x / CELL)));
    const row = Math.max(0, Math.min(ROWS, Math.round(pixel.y / CELL)));
    return { x: (column - ORIGIN.x) * this.grid(), y: (ROWS - ORIGIN.y - row) * this.grid() };
  }

  private hit(pixel: Place): Selection {
    let best: { selection: Selection; distance: number } = {
      selection: null,
      distance: NODE_REACH,
    };
    for (const { node, x, y } of this.drawnNodes()) {
      const distance = Math.hypot(pixel.x - x, pixel.y - y);
      if (distance < best.distance) {
        best = { selection: { kind: 'node', id: node.id }, distance };
      }
    }
    if (best.selection) {
      return best.selection;
    }
    best.distance = MEMBER_REACH;
    for (const { member, x1, y1, x2, y2 } of this.drawnMembers()) {
      const [dx, dy] = [x2 - x1, y2 - y1];
      const t = ((pixel.x - x1) * dx + (pixel.y - y1) * dy) / (dx * dx + dy * dy);
      const part = Math.max(0, Math.min(1, t));
      const distance = Math.hypot(pixel.x - x1 - dx * part, pixel.y - y1 - dy * part);
      if (distance < best.distance) {
        best = { selection: { kind: 'member', id: member.id }, distance };
      }
    }
    return best.selection;
  }

  protected hasMembers(node: FrameNode) {
    return membersOf(this.frame(), node.id).length > 0;
  }

  protected toggleHinge(node: FrameNode) {
    this.change(toggleHinge(this.frame(), node.id));
  }

  protected isHinge(node: FrameNode) {
    return isHinge(this.frame(), node.id);
  }

  protected nameOf(member: Member, end: 'from' | 'to') {
    const node = nodeById(this.frame(), member[end]);
    return `(${round(node.x)}, ${round(node.y)})`;
  }

  protected isKnown(section: Section) {
    return SECTIONS.some((s) => s.name === section.name);
  }
}

function load(): Frame | null {
  try {
    const frame = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    return Array.isArray(frame?.nodes) && Array.isArray(frame?.members) ? frame : null;
  } catch {
    return null;
  }
}
