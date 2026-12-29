import { Directive, signal } from '@angular/core';

/** Enlarges an element while the mouse is over it, without moving its neighbors. */
@Directive({
  selector: '[appMagnifier]',
  host: {
    '[style.position]': '"relative"',
    '[style.transition]': '"transform 0.3s ease"',
    '[style.transform]': 'hovered() ? "scale(1.2)" : null',
    '[style.box-shadow]': 'hovered() ? "0 8px 24px rgb(0 0 0 / 30%)" : null',
    '[style.z-index]': 'hovered() ? 1 : null',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
  },
})
export class Magnifier {
  protected readonly hovered = signal(false);
}
