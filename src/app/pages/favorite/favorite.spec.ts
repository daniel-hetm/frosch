import { TestBed } from '@angular/core/testing';
import { FavoritePage } from './favorite';

describe('FavoritePage', () => {
  beforeEach(() => localStorage.removeItem('frosch.favorite'));
  afterEach(() => localStorage.removeItem('frosch.favorite'));

  function render() {
    const fixture = TestBed.createComponent(FavoritePage);
    fixture.detectChanges();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  function type(element: HTMLElement, selector: string, value: string) {
    const input = element.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  it('saves a complete form and still knows the favorite after a reload', () => {
    const { fixture, element } = render();
    const submit = element.querySelector<HTMLButtonElement>('button[type=submit]')!;

    element.querySelector<HTMLInputElement>('.frog input')!.click();
    type(element, 'textarea', 'So green');
    type(element, 'input[formControlName=visitor]', '   ');
    fixture.detectChanges();
    expect(submit.disabled).toBeTrue();

    type(element, 'input[formControlName=visitor]', 'Kim');
    fixture.detectChanges();
    expect(submit.disabled).toBeFalse();
    submit.click();
    fixture.detectChanges();
    expect(element.querySelector('h2')?.textContent).toBe('Kim loves froggo');

    TestBed.resetTestingModule();
    const reloaded = render();
    expect(reloaded.element.querySelector('h2')?.textContent).toBe('Kim loves froggo');

    reloaded.element.querySelector<HTMLButtonElement>('.result button')!.click();
    reloaded.fixture.detectChanges();
    expect(reloaded.element.querySelector('textarea')?.value).toBe('So green');
  });

  it('starts with the form when the stored data is broken', () => {
    localStorage.setItem('frosch.favorite', '{nope');
    expect(render().element.querySelector('form')).not.toBeNull();
  });
});
