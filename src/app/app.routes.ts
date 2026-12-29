import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', title: 'Frog', component: Home },
  {
    path: 'pictures',
    title: 'Frog – Pictures',
    loadComponent: () => import('./pages/pictures/pictures').then((m) => m.Pictures),
  },
  {
    path: 'favorite',
    title: 'Frog – Favorite',
    loadComponent: () => import('./pages/favorite/favorite').then((m) => m.FavoritePage),
  },
  {
    path: 'sandfall',
    title: 'Frog – Sandfall',
    loadComponent: () => import('./pages/sandfall/sandfall').then((m) => m.Sandfall),
  },
  { path: '**', redirectTo: 'home' },
];
