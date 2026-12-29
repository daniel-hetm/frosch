import { Component, computed, signal } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { LineChart } from '../../components/line-chart/line-chart';
import { Quantity } from '../../components/quantity/quantity';
import { bisect, round } from '../../utils/format';
import { CRESTS, weirFlow } from './weir-model';

const HEIGHT = 260;
const FLOOR = 240;
const X = 300;

@Component({
  selector: 'app-weir',
  imports: [LineChart, MatButtonToggleModule, Quantity],
  templateUrl: './weir.html',
  styleUrl: './weir.sass',
})
export class Weir {
  protected readonly round = round;
  protected readonly crests = CRESTS;
  protected readonly crest = signal(3);
  protected readonly width = signal(10);
  protected readonly weirHeight = signal(2);
  protected readonly wanted = signal<'discharge' | 'depth'>('discharge');
  private readonly givenDepth = signal(0.6);
  protected readonly givenDischarge = signal(10);
  private readonly heldTop = signal<number | null>(null);

  private readonly at = computed(() => {
    const [crest, width, height] = [CRESTS[this.crest()], this.width(), this.weirHeight()];
    return (h: number) => weirFlow(crest, width, height, h);
  });
  /** Water above the crest, m */
  protected readonly depth = computed(() =>
    this.wanted() === 'discharge'
      ? this.givenDepth()
      : bisect((h) => this.at()(h).discharge, this.givenDischarge(), 0, 1000),
  );
  protected readonly result = computed(() => this.at()(this.depth()));
  protected readonly current = computed(() => ({ x: this.depth(), y: this.result().discharge }));
  protected readonly curve = computed(() =>
    Array.from({ length: 61 }, (_, i) => {
      const x = (this.depth() * 1.5 * i) / 60;
      return { x, y: this.at()(x).discharge };
    }),
  );

  private readonly top = computed(
    () => this.heldTop() ?? this.weirHeight() + Math.max(this.depth() * 1.3, this.weirHeight() / 2),
  );
  protected readonly sketch = computed(() => {
    const scale = (FLOOR - 20) / this.top();
    const crest = FLOOR - this.weirHeight() * scale;
    const h = this.depth() * scale;
    const level = crest - h;
    const mu = CRESTS[this.crest()].mu;
    const name = CRESTS[this.crest()].name;
    const back = mu === null ? X + 8 : name.startsWith('Broad') ? X + 120 : X + 60;
    const body =
      mu === null
        ? `M${X} ${FLOOR} V${crest} L${back} ${crest + 8} V${FLOOR} Z`
        : name.startsWith('Broad')
          ? `M${X} ${FLOOR} V${crest} H${back} V${FLOOR} Z`
          : `M${X} ${FLOOR} V${crest + 20} Q${X} ${crest} ${X + 30} ${crest} Q${back} ${crest} ${back + 60} ${FLOOR} Z`;
    // The jet: over the crest at about 2/3 of the depth, then down to the lower bed.
    const end = Math.min(620, back + 60 + h);
    const thin = Math.max(3, h / 3);
    const water =
      `M0 ${level} H${X - h} Q${X} ${level} ${back} ${crest - (h * 2) / 3} ` +
      `Q${back + 50 + h / 2} ${crest - h / 2} ${end} ${FLOOR - thin} H640 V${FLOOR} H0 Z`;
    return { scale, crest, level, body, water };
  });

  protected setDepth(depth: number) {
    this.wanted.set('discharge');
    this.givenDepth.set(depth);
  }

  protected want(wanted: 'discharge' | 'depth') {
    const { x, y } = this.current();
    this.givenDepth.set(x);
    this.givenDischarge.set(y);
    this.wanted.set(wanted);
  }

  protected startDrag(event: PointerEvent) {
    (event.currentTarget as Element).setPointerCapture(event.pointerId);
    this.heldTop.set(this.top());
    this.drag(event);
  }

  protected drag(event: PointerEvent) {
    const top = this.heldTop();
    if (top === null) {
      return;
    }
    const box = (event.currentTarget as Element).getBoundingClientRect();
    const y = ((event.clientY - box.top) / box.height) * HEIGHT;
    const { crest, scale } = this.sketch();
    this.setDepth(Math.min(top - this.weirHeight(), Math.max(0.01, (crest - y) / scale)));
  }

  protected endDrag() {
    this.heldTop.set(null);
  }
}
