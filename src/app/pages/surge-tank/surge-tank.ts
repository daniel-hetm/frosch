import { Component, computed, signal } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { LineChart, Mark } from '../../components/line-chart/line-chart';
import { Quantity } from '../../components/quantity/quantity';
import { round } from '../../utils/format';
import { SurgeSystem, surge } from './surge-tank-model';

@Component({
  selector: 'app-surge-tank',
  imports: [LineChart, MatButtonToggleModule, Quantity],
  templateUrl: './surge-tank.html',
  styleUrl: './surge-tank.sass',
})
export class SurgeTank {
  protected readonly round = round;
  protected readonly length = signal(5000);
  protected readonly diameter = signal(4);
  protected readonly friction = signal(0.015);
  protected readonly tank = signal(10);
  protected readonly discharge = signal(30);
  protected readonly head = signal(300);
  protected readonly event = signal<SurgeSystem['event']>('stop');
  /** Shown moment, as a part of the whole time. */
  protected readonly part = signal(0.0625);

  protected readonly result = computed(() =>
    surge({
      length: this.length(),
      diameter: this.diameter(),
      friction: this.friction(),
      tank: this.tank(),
      discharge: this.discharge(),
      head: this.head(),
      event: this.event(),
    }),
  );
  protected readonly current = computed(() => {
    const { levels } = this.result();
    return levels[Math.round(this.part() * (levels.length - 1))];
  });
  protected readonly marks = computed<Mark[]>(() => {
    const { highest, lowest } = this.result();
    return [
      { value: highest, label: `highest ${round(highest)} m` },
      { value: lowest, label: `lowest ${round(lowest)} m` },
    ];
  });

  protected readonly sketch = computed(() => {
    const { highest, lowest } = this.result();
    const reach = Math.max(highest, -lowest, 0.01);
    const y = (level: number) => 100 - (level / reach) * 75;
    return { level: y(this.current().y), highest: y(highest), lowest: y(lowest) };
  });

  protected scrub(event: Event) {
    this.part.set((event.target as HTMLInputElement).valueAsNumber);
  }
}
