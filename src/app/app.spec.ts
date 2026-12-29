import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('links to every page', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const links = [...fixture.nativeElement.querySelectorAll('nav a')] as HTMLAnchorElement[];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/home',
      '/pictures',
      '/favorite',
      '/sandfall',
    ]);
  });

  for (const [url, heading, title] of [
    ['/', 'All about frogs', 'Frog'],
    ['/pictures', 'Frog pictures', 'Frog – Pictures'],
    ['/favorite', 'Favorite Frog?', 'Frog – Favorite'],
    ['/sandfall', 'Sandfall', 'Frog – Sandfall'],
    ['/unknown', 'All about frogs', 'Frog'],
  ]) {
    it(`shows "${heading}" at ${url}`, async () => {
      const harness = await RouterTestingHarness.create(url);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(heading);
      expect(TestBed.inject(Title).getTitle()).toBe(title);
    });
  }
});
