import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Game } from './game';

describe('Game', () => {
  it('shows the game of the route and makes it fullscreen', async () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { data: { name: 'Chess', folder: 'chess' } } },
        },
      ],
    });
    const fixture = TestBed.createComponent(Game);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const frame = element.querySelector('iframe')!;
    expect(frame.getAttribute('src')).toBe('games/chess/index.html');
    expect(frame.title).toBe('Chess');

    const fullscreen = spyOn(frame, 'requestFullscreen').and.resolveTo();
    element.querySelector('button')!.click();
    expect(fullscreen).toHaveBeenCalled();
  });
});
