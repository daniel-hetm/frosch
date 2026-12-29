import { Component, ElementRef, OnDestroy, computed, inject, input, signal } from '@angular/core';
import { round } from '../../utils/format';

export type Point = { x: number; y: number };
export type Mark = { value: number; label: string };

const HEIGHT = 260;
const MARGIN = { top: 28, right: 16, bottom: 42, left: 56 };

/** One line with axes. Hovering shows the values. */
@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.html',
  styleUrl: './line-chart.sass',
})
export class LineChart implements OnDestroy {
  readonly points = input.required<Point[]>();
  readonly xLabel = input.required<string>();
  readonly yLabel = input.required<string>();
  /** Horizontal reference lines. */
  readonly marks = input<Mark[]>([]);
  /** Where a dot shows the current state, if there is one. */
  readonly current = input<Point | null>(null);

  protected readonly round = round;
  protected readonly height = HEIGHT;
  protected readonly margin = MARGIN;
  protected readonly width = signal(600);
  private readonly hoverX = signal<number | null>(null);

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly observer = new ResizeObserver(([entry]) =>
    this.width.set(Math.max(260, Math.floor(entry.contentRect.width))),
  );

  protected readonly plot = computed(() => {
    const points = this.points();
    const current = this.current();
    const xs = [...points, ...(current ? [current] : [])].map((point) => point.x);
    const ys = [
      ...[...points, ...(current ? [current] : [])].map((point) => point.y),
      ...this.marks().map((mark) => mark.value),
    ];
    const x = axis(xs, this.width() < 450 ? 4 : 8, false);
    const y = axis(ys, 5, true);
    const right = this.width() - MARGIN.right;
    const bottom = HEIGHT - MARGIN.bottom;
    const toX = (value: number) =>
      MARGIN.left + ((value - x.from) / (x.to - x.from)) * (right - MARGIN.left);
    const toY = (value: number) =>
      bottom - ((value - y.from) / (y.to - y.from)) * (bottom - MARGIN.top);
    return {
      right,
      bottom,
      toX,
      toY,
      xTicks: x.ticks,
      yTicks: y.ticks,
      line: points.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' '),
    };
  });

  protected readonly hovered = computed(() => {
    const x = this.hoverX();
    const points = this.points();
    if (x === null || points.length === 0) {
      return null;
    }
    const { toX, toY, right } = this.plot();
    const point = points.reduce((best, p) =>
      Math.abs(toX(p.x) - x) < Math.abs(toX(best.x) - x) ? p : best,
    );
    const left = toX(point.x);
    return { ...point, left, top: toY(point.y), flip: left > (right + MARGIN.left) / 2 };
  });

  constructor() {
    this.observer.observe(this.element);
  }

  ngOnDestroy() {
    this.observer.disconnect();
  }

  protected hover(event: PointerEvent) {
    this.hoverX.set(event.clientX - this.element.getBoundingClientRect().left);
  }

  protected leave() {
    this.hoverX.set(null);
  }
}

/** Round tick values that cover all values. */
function axis(values: number[], count: number, padded: boolean) {
  let from = Math.min(0, ...values);
  let to = Math.max(0, ...values);
  if (to - from < 1e-9) {
    to = from + 1;
  }
  const rough = (to - from) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((s) => s * power).find((s) => s >= rough)!;
  if (padded) {
    from = Math.floor(from / step) * step;
    to = Math.ceil(to / step) * step;
  }
  const ticks: number[] = [];
  for (let i = Math.ceil(from / step - 1e-9); i * step <= to + step * 1e-6; i++) {
    ticks.push(i * step);
  }
  return { from, to, ticks };
}
