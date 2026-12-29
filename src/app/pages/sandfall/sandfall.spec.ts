import { TestBed } from '@angular/core/testing';
import { Sandfall } from './sandfall';

describe('Sandfall', () => {
  it('draws the frog and removes it on clear', () => {
    const fixture = TestBed.createComponent(Sandfall);
    fixture.detectChanges();
    const canvas: HTMLCanvasElement = fixture.nativeElement.querySelector('canvas');
    const isPainted = () =>
      canvas
        .getContext('2d')!
        .getImageData(0, 0, canvas.width, canvas.height)
        .data.some((value) => value > 0);
    expect(isPainted()).toBeTrue();

    const buttons = [...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
    buttons.find((button) => button.textContent?.trim() === 'Clear')!.click();
    expect(isPainted()).toBeFalse();
  });
});
