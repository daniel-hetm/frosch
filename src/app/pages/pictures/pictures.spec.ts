import { TestBed } from '@angular/core/testing';
import { FrogProvider } from '../../services/frog-provider';
import { Pictures } from './pictures';

describe('Pictures', () => {
  it('shows every frog', () => {
    const fixture = TestBed.createComponent(Pictures);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-frog-card').length).toBe(
      TestBed.inject(FrogProvider).frogs.length,
    );
  });

  it('enlarges the whole card on hover', () => {
    const fixture = TestBed.createComponent(Pictures);
    fixture.detectChanges();
    const card: HTMLElement = fixture.nativeElement.querySelector('app-frog-card');
    card.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(card.style.transform).toBe('scale(1.2)');
    expect(card.querySelector('img')?.style.transform).toBe('');
  });
});
