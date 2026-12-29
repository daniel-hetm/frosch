import { Component, computed, signal } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { LineChart } from '../../components/line-chart/line-chart';
import { Quantity } from '../../components/quantity/quantity';
import { round } from '../../utils/format';
import { Section, criticalDepth, depthFor, flow, geometry } from './channel-model';

type Shape = 'trapezoid' | 'rectangle' | 'circle';

const WIDTH = 640;
const HEIGHT = 280;
const FLOOR = 250;

@Component({
  selector: 'app-channel-flow',
  imports: [LineChart, MatButtonToggleModule, Quantity],
  templateUrl: './channel-flow.html',
  styleUrl: './channel-flow.sass',
})
export class ChannelFlow {
  protected readonly round = round;
  protected readonly surfaces = [
    { name: 'Smooth plastic, steel', kst: 100 },
    { name: 'Smooth concrete', kst: 80 },
    { name: 'Rough concrete, brick', kst: 60 },
    { name: 'Straight earth channel', kst: 45 },
    { name: 'Natural river, gravel', kst: 35 },
    { name: 'River with weeds, rocks', kst: 25 },
    { name: 'Wild stream, floodplain with bushes', kst: 15 },
  ];

  protected readonly shape = signal<Shape>('trapezoid');
  protected readonly wanted = signal<'discharge' | 'depth'>('discharge');
  protected readonly bottom = signal(3);
  protected readonly bank = signal(1.5);
  protected readonly diameter = signal(1);
  protected readonly kst = signal(35);
  /** ‰ */
  protected readonly slope = signal(1);
  private readonly givenDepth = signal(1.2);
  protected readonly givenDischarge = signal(5);
  /** While the water is dragged, the drawing must not change its size. */
  private readonly heldTop = signal<number | null>(null);

  private readonly section = computed<Section>(() =>
    this.shape() === 'circle'
      ? { shape: 'circle', d: this.diameter() }
      : {
          shape: 'trapezoid',
          b: this.bottom(),
          m: this.shape() === 'rectangle' ? 0 : this.bank(),
        },
  );
  /** Water depth in m, or null if the discharge does not fit through the pipe. */
  protected readonly depth = computed(() => {
    const section = this.section();
    if (this.wanted() === 'depth') {
      return depthFor(section, this.kst(), this.slope() / 1000, this.givenDischarge());
    }
    return section.shape === 'circle' ? Math.min(section.d, this.givenDepth()) : this.givenDepth();
  });
  protected readonly result = computed(() => {
    const depth = this.depth();
    if (depth === null) {
      return null;
    }
    const result = flow(this.section(), this.kst(), this.slope() / 1000, depth);
    const { froude } = result;
    return {
      ...result,
      critical: criticalDepth(this.section(), result.discharge),
      regime:
        froude === null
          ? 'full pipe'
          : froude < 0.99
            ? 'subcritical (strömend)'
            : froude > 1.01
              ? 'supercritical (schießend)'
              : 'critical',
    };
  });

  protected readonly curve = computed(() => {
    const section = this.section();
    const top = section.shape === 'circle' ? section.d : Math.max(0.1, (this.depth() ?? 1) * 1.5);
    return Array.from({ length: 81 }, (_, i) => {
      const depth = (top * i) / 80;
      return { x: depth, y: flow(section, this.kst(), this.slope() / 1000, depth).discharge };
    });
  });
  protected readonly current = computed(() => ({
    x: this.depth() ?? 0,
    y: this.result()?.discharge ?? 0,
  }));

  private readonly drawnTop = computed(() => {
    const section = this.section();
    return section.shape === 'circle'
      ? section.d
      : (this.heldTop() ?? Math.max(0.05, (this.depth() ?? 1) * 1.4));
  });
  protected readonly sketch = computed(() => {
    const section = this.section();
    const top = this.drawnTop();
    const depth = this.depth() ?? top;
    const width = section.shape === 'circle' ? section.d : geometry(section, top).surface;
    const scale = Math.min((WIDTH - 120) / width, (FLOOR - 30) / top);
    const middle = WIDTH / 2;
    const outline = (h: number) => {
      if (section.shape === 'circle') {
        const r = (section.d / 2) * scale;
        const half = (geometry(section, h).surface / 2) * scale;
        const large = h > section.d / 2 ? 1 : 0;
        const y = FLOOR - h * scale;
        // An arc cannot end where it starts, so a full pipe needs a tiny gap.
        const x = Math.max(half, 0.01);
        return `M${middle - x} ${y} A${r} ${r} 0 ${large} 0 ${middle + x} ${y}`;
      }
      const low = (section.b / 2) * scale;
      const high = low + section.m * h * scale;
      const y = FLOOR - h * scale;
      return `M${middle - high} ${y} L${middle - low} ${FLOOR} H${middle + low} L${middle + high} ${y}`;
    };
    return {
      scale,
      level: FLOOR - depth * scale,
      water: outline(depth) + 'Z',
      walls: outline(top),
    };
  });

  protected setDepth(depth: number) {
    this.wanted.set('discharge');
    this.givenDepth.set(depth);
  }

  protected setDischarge(discharge: number) {
    this.wanted.set('depth');
    this.givenDischarge.set(discharge);
  }

  /** Keeps the current state, so that nothing jumps when the other value becomes the given one. */
  protected want(wanted: 'discharge' | 'depth') {
    const { x, y } = this.current();
    if (wanted === 'depth') {
      this.givenDischarge.set(Math.max(0.001, y));
    } else if (this.depth() !== null) {
      this.givenDepth.set(x);
    }
    this.wanted.set(wanted);
  }

  protected startDrag(event: PointerEvent) {
    (event.currentTarget as Element).setPointerCapture(event.pointerId);
    this.heldTop.set(this.drawnTop());
    this.drag(event);
  }

  protected drag(event: PointerEvent) {
    const top = this.heldTop();
    if (top === null) {
      return;
    }
    const box = (event.currentTarget as Element).getBoundingClientRect();
    const y = ((event.clientY - box.top) / box.height) * HEIGHT;
    this.setDepth(Math.min(top, Math.max(top / 100, (FLOOR - y) / this.sketch().scale)));
  }

  protected endDrag() {
    this.heldTop.set(null);
  }
}
