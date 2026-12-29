import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Magnifier } from './magnifier';

@Component({ imports: [Magnifier], template: '<img appMagnifier alt="" />' })
class Host {}

describe('Magnifier', () => {
  it('enlarges the element only while hovered', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img.style.transform).toBe('');

    img.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(img.style.transform).toBe('scale(1.2)');

    img.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(img.style.transform).toBe('');
  });
});
