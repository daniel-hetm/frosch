import { fakeAsync, flushMicrotasks, tick } from '@angular/core/testing';
import { LiveData } from './live-data';

describe('LiveData', () => {
  it('asks only when told to, and at most every five seconds', fakeAsync(() => {
    const load = jasmine.createSpy().and.resolveTo('sunny');
    const live = new LiveData<string>(load);
    tick(60_000);
    expect(load).not.toHaveBeenCalled();

    live.refresh();
    flushMicrotasks();
    expect(live.data()).toBe('sunny');
    tick(4000);
    live.refresh();
    expect(load).toHaveBeenCalledTimes(1);

    tick(1000);
    live.refresh();
    expect(load).toHaveBeenCalledTimes(2);
    tick(60_000);
    expect(load).toHaveBeenCalledTimes(2);
  }));

  it('keeps the old data when a refresh fails', fakeAsync(() => {
    const load = jasmine.createSpy().and.resolveTo(1);
    const live = new LiveData<number>(load);
    live.refresh();
    tick(5000);
    load.and.rejectWith(new Error('offline'));
    live.refresh();
    tick(5000);
    expect(live.error()).toBeTrue();
    expect(live.loading()).toBeFalse();
    expect(live.data()).toBe(1);
  }));
});
