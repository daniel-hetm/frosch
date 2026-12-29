import { signal } from '@angular/core';

export const MIN_WAIT_SECONDS = 5;

/**
 * Data from another server that is only asked for by calling refresh(), and at most every five
 * seconds. Belongs in a service, so that leaving and reopening a page does not get around that.
 */
export class LiveData<T> {
  private readonly current = signal<T | null>(null);
  private readonly time = signal<Date | null>(null);
  private readonly busy = signal(false);
  private readonly failed = signal(false);
  private readonly seconds = signal(0);

  readonly data = this.current.asReadonly();
  readonly loadedAt = this.time.asReadonly();
  readonly loading = this.busy.asReadonly();
  readonly error = this.failed.asReadonly();
  /** How long until the next refresh is allowed. */
  readonly wait = this.seconds.asReadonly();

  constructor(private readonly load: () => Promise<T>) {}

  async refresh() {
    if (this.busy() || this.seconds() > 0) {
      return;
    }
    this.busy.set(true);
    this.startWaiting();
    try {
      this.current.set(await this.load());
      this.time.set(new Date());
      this.failed.set(false);
    } catch {
      // The old data stays, together with its time.
      this.failed.set(true);
    } finally {
      this.busy.set(false);
    }
  }

  private startWaiting() {
    this.seconds.set(MIN_WAIT_SECONDS);
    const timer = setInterval(() => {
      this.seconds.update((seconds) => seconds - 1);
      if (this.seconds() <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  }
}

export async function getJson<T>(url: string, params: Record<string, string>): Promise<T> {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`${url} answered with ${response.status}`);
  }
  return response.json();
}
