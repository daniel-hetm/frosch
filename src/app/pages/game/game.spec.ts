import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Game } from './game';

describe('Game', () => {
  function open() {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { data: { name: 'Chess', folder: 'chess' } } },
        },
      ],
    });
    return TestBed.createComponent(Game);
  }

  it('shows the game of the route and makes it fullscreen', () => {
    const fixture = open();
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const frame = element.querySelector('iframe')!;
    expect(frame.getAttribute('src')).toBe('games/chess/index.html');
    expect(frame.title).toBe('Chess');

    const fullscreen = spyOn(frame, 'requestFullscreen').and.resolveTo();
    element.querySelector('button')!.click();
    expect(fullscreen).toHaveBeenCalled();
  });

  it('offers a download only of games that tell their version', () => {
    const fixture = open();
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const frame = element.querySelector('iframe')!;
    const page = document.implementation.createHTMLDocument();
    spyOnProperty(frame, 'contentDocument').and.returnValue(page);
    const load = () => {
      frame.dispatchEvent(new Event('load'));
      fixture.detectChanges();
      return element.querySelector('a');
    };
    expect(load()).toBeNull();

    page.head.innerHTML = '<meta name="version" content="v0.2">';
    const link = load()!;
    expect(link.getAttribute('href')).toBe('games/chess.zip');
    expect(link.download).toBe('chess-v0.2.zip');
  });
});
