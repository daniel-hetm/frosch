import { Component, OnDestroy, computed, effect, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { LineChart, Mark } from '../../components/line-chart/line-chart';
import { Quantity } from '../../components/quantity/quantity';
import { round } from '../../utils/format';
import { simulate, waterHammer } from './water-hammer-model';

const PLAY_MS = 12_000;
/** Drawing area of the sketch. */
const LEFT = 90;
const RIGHT = 560;
const TOP = 20;
const BOTTOM = 250;

@Component({
  selector: 'app-water-hammer',
  imports: [LineChart, MatButton, Quantity],
  templateUrl: './water-hammer.html',
  styleUrl: './water-hammer.sass',
})
export class WaterHammer implements OnDestroy {
  protected readonly round = round;
  protected readonly materials = [
    { name: 'Steel', modulus: 210_000 },
    { name: 'Ductile iron', modulus: 170_000 },
    { name: 'Concrete', modulus: 30_000 },
    { name: 'GRP', modulus: 20_000 },
    { name: 'PE', modulus: 900 },
  ];

  protected readonly length = signal(500);
  protected readonly head = signal(300);
  protected readonly diameter = signal(1.5);
  protected readonly wall = signal(20);
  protected readonly modulus = signal(210_000);
  protected readonly discharge = signal(8);
  protected readonly closing = signal(3);
  protected readonly friction = signal(0.015);

  private readonly pipe = computed(() => ({
    length: this.length(),
    head: this.head(),
    diameter: this.diameter(),
    wall: this.wall(),
    modulus: this.modulus(),
    discharge: this.discharge(),
    closing: this.closing(),
    friction: this.friction(),
  }));
  protected readonly result = computed(() => waterHammer(this.pipe()));
  /** Without enough head, the chosen discharge cannot flow in the first place. */
  protected readonly possible = computed(() => this.result().loss < this.head());
  protected readonly simulation = computed(() => simulate(this.pipe()));

  protected readonly trace = computed(() =>
    this.simulation().frames.map(({ time, heads }) => ({ x: time, y: heads[heads.length - 1] })),
  );
  protected readonly marks = computed<Mark[]>(() => [
    { value: this.head(), label: 'static' },
    { value: this.simulation().max, label: `max ${round(this.simulation().max)} m` },
  ]);

  protected readonly frame = signal(0);
  protected readonly playing = signal(false);
  private frameId = 0;

  protected readonly now = computed(() => {
    const { frames } = this.simulation();
    return frames[Math.min(this.frame(), frames.length - 1)];
  });
  protected readonly current = computed(() => ({
    x: this.now().time,
    y: this.now().heads[this.now().heads.length - 1],
  }));

  protected readonly sketch = computed(() => {
    const { highest, lowest } = this.simulation();
    const top = Math.max(this.head(), ...highest) * 1.05;
    const bottom = Math.min(0, ...lowest);
    const y = (value: number) => BOTTOM - ((value - bottom) / (top - bottom)) * (BOTTOM - TOP);
    const line = (heads: number[]) =>
      heads
        .map((head, i) => `${LEFT + ((RIGHT - LEFT) * i) / (heads.length - 1)},${y(head)}`)
        .join(' ');
    return {
      water: y(this.head()),
      valve: y(0),
      // The envelope is one area: along the highest heads and back along the lowest.
      envelope: `${line(highest)} ${line(lowest).split(' ').reverse().join(' ')}`,
      heads: line(this.now().heads),
      end: y(this.current().y),
      closed: Math.min(1, this.closing() > 0 ? this.now().time / this.closing() : 1),
    };
  });

  constructor() {
    // Another pipe starts from the beginning.
    effect(() => {
      this.pipe();
      this.stop();
      this.frame.set(0);
    });
  }

  ngOnDestroy() {
    this.stop();
  }

  protected play() {
    this.stop();
    const last = this.simulation().frames.length - 1;
    const start = performance.now();
    this.playing.set(true);
    const next = () => {
      const part = (performance.now() - start) / PLAY_MS;
      this.frame.set(Math.min(last, Math.round(part * last)));
      if (part < 1) {
        this.frameId = requestAnimationFrame(next);
      } else {
        this.playing.set(false);
      }
    };
    this.frameId = requestAnimationFrame(next);
  }

  protected scrub(event: Event) {
    this.stop();
    this.frame.set((event.target as HTMLInputElement).valueAsNumber);
  }

  protected stop() {
    cancelAnimationFrame(this.frameId);
    this.playing.set(false);
  }
}
