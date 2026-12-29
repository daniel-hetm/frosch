import { TestBed } from '@angular/core/testing';
import { Special } from './special';

describe('Special', () => {
  it('alternates between the buttons and shows only special frogs', () => {
    const fixture = TestBed.createComponent(Special);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const [first, second] = element.querySelectorAll('button');
    const name = () => element.querySelector('h3')?.textContent;

    expect(name()).toBe('froggorino');
    expect(second.disabled).toBeTrue();

    first.click();
    fixture.detectChanges();
    expect(name()).toBe('le frog');
    expect(first.disabled).toBeTrue();

    second.click();
    fixture.detectChanges();
    expect(name()).toBe('moss boss');
    expect(second.disabled).toBeTrue();
  });
});
