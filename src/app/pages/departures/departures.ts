import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { Refresh } from '../../components/refresh/refresh';
import { DeparturesData, timeText } from './departures-data';

const ROWS = 5;
/** Departures stay on the board for a moment. */
const GRACE_MS = 20_000;

@Component({
  selector: 'app-departures',
  imports: [Refresh],
  templateUrl: './departures.html',
  styleUrl: './departures.sass',
})
export class Departures implements OnInit, OnDestroy {
  protected readonly live = inject(DeparturesData).stops;
  private readonly now = signal(Date.now());
  /** Only counts down the minutes on the boards. It does not load anything. */
  private readonly timer = setInterval(() => this.now.set(Date.now()), 5000);

  protected readonly stops = computed(() => {
    // Also depends on the loading time, or fresh data would be compared to an old clock.
    const now = Math.max(this.now(), this.live.loadedAt()?.getTime() ?? 0);
    return this.live.data()?.map((stop) => ({
      name: stop.name,
      platforms: stop.platforms.map((platform) => ({
        ...platform,
        rows: platform.departures
          .filter((departure) => departure.time > now - GRACE_MS)
          .slice(0, ROWS)
          .map((departure) => ({ ...departure, text: timeText(departure, now) })),
      })),
    }));
  });

  protected readonly notices = computed(() => [
    ...new Set(this.live.data()?.flatMap((stop) => stop.notices)),
  ]);

  ngOnInit() {
    this.live.refresh();
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
