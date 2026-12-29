import { BreakpointObserver } from '@angular/cdk/layout';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { Game } from './pages/game/game';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    // Without the frame, or the tests would start the real games.
    // And without real requests to the weather and timetable servers.
    spyOn(window, 'fetch').and.rejectWith(new Error('offline'));
    TestBed.overrideComponent(Game, { set: { template: '<h1>{{ game.name }}</h1>' } });
  });

  const pages = [
    ...['/home', '/pictures', '/favorite'],
    ...['/sandfall', '/pirates', '/stream-table'],
    ...['/weather', '/departures'],
    ...['/water-hammer', '/surge-tank', '/channel-flow', '/weir', '/frame'],
  ];
  const paths = (links: Iterable<Element>) => [...links].map((link) => link.getAttribute('href'));

  function render(narrow: boolean) {
    TestBed.overrideProvider(BreakpointObserver, {
      useValue: { observe: () => of({ matches: narrow }) },
    });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('links to every page', () => {
    expect(paths(render(false).element.querySelectorAll('nav a'))).toEqual(pages);
  });

  it('puts the links into one menu per group on narrow screens', async () => {
    const { fixture, element } = render(true);
    await TestBed.inject(Router).navigateByUrl('/sandfall');
    fixture.detectChanges();
    expect(element.querySelector('nav a')).toBeNull();

    const [frog, games] = element.querySelectorAll('button');
    expect(frog.classList).not.toContain('active');
    expect(games.classList).toContain('active');

    games.click();
    fixture.detectChanges();
    expect(paths(document.querySelectorAll('.mat-mdc-menu-panel a'))).toEqual(pages.slice(3, 6));
  });

  for (const [url, heading, title] of [
    ['/', 'All about frogs', 'Frog'],
    ['/pictures', 'Frog pictures', 'Frog – Pictures'],
    ['/favorite', 'Favorite Frog?', 'Frog – Favorite'],
    ['/sandfall', 'Sandfall', 'Frog – Sandfall'],
    ['/pirates', 'Pirates', 'Frog – Pirates'],
    ['/stream-table', 'Stream table', 'Frog – Stream table'],
    ['/weather', 'Weather in Karlsruhe', 'Frog – Weather'],
    ['/departures', 'Departures', 'Frog – Departures'],
    ['/water-hammer', 'Water hammer', 'Frog – Water hammer'],
    ['/surge-tank', 'Surge tank', 'Frog – Surge tank'],
    ['/channel-flow', 'Channel flow', 'Frog – Channel flow'],
    ['/weir', 'Weir', 'Frog – Weir'],
    ['/frame', 'Frame', 'Frog – Frame'],
    ['/unknown', 'All about frogs', 'Frog'],
  ]) {
    it(`shows "${heading}" at ${url}`, async () => {
      const harness = await RouterTestingHarness.create(url);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(heading);
      expect(TestBed.inject(Title).getTitle()).toBe(title);
    });
  }
});
