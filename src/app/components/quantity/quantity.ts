import { Component, computed, input, model } from '@angular/core';

/** A number with its unit, to be typed or set with a slider. */
@Component({
  selector: 'app-quantity',
  templateUrl: './quantity.html',
  styleUrl: './quantity.sass',
})
export class Quantity {
  private static count = 0;
  protected readonly id = `quantity-${Quantity.count++}`;

  readonly label = input.required<string>();
  readonly unit = input('');
  readonly min = input(0);
  /** End of the slider. Ten times as much can be typed, unless there is a limit. */
  readonly max = input.required<number>();
  readonly step = input(0.1);
  readonly hardLimit = input<number>();
  readonly value = model.required<number>();

  protected readonly limit = computed(() => this.hardLimit() ?? this.max() * 10);
  protected readonly shown = computed(() => Number(this.value().toPrecision(5)));

  protected slide(event: Event) {
    this.value.set((event.target as HTMLInputElement).valueAsNumber);
  }

  protected type(event: Event) {
    const field = event.target as HTMLInputElement;
    if (Number.isFinite(field.valueAsNumber)) {
      this.value.set(Math.min(this.limit(), Math.max(this.min(), field.valueAsNumber)));
    }
    // Also when the value stays the same, for example after an empty input.
    field.value = String(this.shown());
  }
}
