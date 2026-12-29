import { TestBed } from '@angular/core/testing';
import { Quantity } from './quantity';

describe('Quantity', () => {
  it('takes typed numbers within the limits and ignores nonsense', () => {
    const fixture = TestBed.createComponent(Quantity);
    fixture.componentRef.setInput('label', 'Length');
    fixture.componentRef.setInput('min', 1);
    fixture.componentRef.setInput('max', 10);
    fixture.componentRef.setInput('value', 5);
    fixture.detectChanges();
    const field: HTMLInputElement = fixture.nativeElement.querySelector('input[type=number]');
    for (const [typed, expected] of [
      ['7.5', 7.5],
      ['', 7.5],
      ['-3', 1],
      ['50', 50],
      ['5000', 100],
    ] as const) {
      field.value = typed;
      field.dispatchEvent(new Event('change'));
      expect(fixture.componentInstance.value()).toBe(expected);
      expect(field.value).toBe(String(expected));
    }
  });
});
