import { TestBed } from '@angular/core/testing';
import { FramePage } from './frame';

describe('FramePage', () => {
  beforeEach(() => localStorage.removeItem('frosch.frame'));
  afterAll(() => localStorage.removeItem('frosch.frame'));

  it('draws a beam with supports and a load, and undoes it', () => {
    const fixture = TestBed.createComponent(FramePage);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const svg = element.querySelector('svg')!;
    // The pointer of a test does not exist for the browser.
    spyOn(svg, 'setPointerCapture');
    const click = (text: string) => {
      const buttons = [...element.querySelectorAll('button')];
      buttons.find((button) => button.textContent?.trim() === text)!.click();
      fixture.detectChanges();
    };
    /** At a crossing of the grid */
    const point = (type: string, column: number, row: number) => {
      const box = svg.getBoundingClientRect();
      const size = box.height / 14;
      const at = { clientX: box.left + column * size, clientY: box.top + row * size };
      svg.dispatchEvent(new PointerEvent(type, at));
      fixture.detectChanges();
    };

    click('Clear');
    expect(element.textContent).toContain('Draw a member first');
    point('pointerdown', 2, 8);
    point('pointermove', 6, 8);
    point('pointerup', 6, 8);
    expect(element.textContent).toContain('can move');

    click('Fixed');
    point('pointerdown', 2, 8);
    expect(element.textContent).toContain('Statically determinate');
    click('Force');
    point('pointerdown', 6, 8);
    // 10 kN at the end of 2 m
    expect(element.querySelector('table')!.textContent).toContain('20');

    click('Roller');
    point('pointerdown', 6, 8);
    expect(element.textContent).toContain('indeterminate to degree 1');
    click('Undo');
    expect(element.textContent).toContain('Statically determinate');

    click('Vertical roller');
    // One tool at a time, although they are in several groups
    expect(element.querySelectorAll('.tools .mat-button-toggle-checked').length).toBe(1);
    point('pointerdown', 6, 8);
    // Holds only horizontally, so the fixed end still carries the whole moment.
    expect(element.textContent).toContain('indeterminate to degree 1');
    expect(element.querySelector('table')!.textContent).toContain('20');
  });
});
