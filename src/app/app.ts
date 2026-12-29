import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatMenuModule } from '@angular/material/menu';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatMenuModule],
  templateUrl: './app.html',
  styleUrl: './app.sass',
})
export class App {
  /** Too narrow for all links in one row, so every group becomes a menu. */
  protected readonly narrow = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width: 700px)')
      .pipe(map((state) => state.matches)),
  );
  protected readonly path = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.split(/[?#]/)[0]),
    ),
  );

  protected readonly groups = [
    {
      name: 'Frog',
      links: [
        { label: 'home', path: '/home' },
        { label: 'pictures', path: '/pictures' },
        { label: 'favorite', path: '/favorite' },
      ],
    },
    {
      name: 'Games',
      links: [
        { label: 'sandfall', path: '/sandfall' },
        { label: 'pirates', path: '/pirates' },
        { label: 'stream table', path: '/stream-table' },
      ],
    },
  ];

  protected isCurrent(group: { links: { path: string }[] }) {
    return group.links.some((link) => link.path === this.path());
  }
}
