import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import type { GameData } from './pages/game/game';

const loadGame = () => import('./pages/game/game').then((m) => m.Game);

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
  {
    path: 'pirates',
    title: 'Frog – Pirates',
    loadComponent: loadGame,
    data: { name: 'Pirates', folder: 'pirates' } satisfies GameData,
  },
  {
    path: 'stream-table',
    title: 'Frog – Stream table',
    loadComponent: loadGame,
    data: { name: 'Stream table', folder: 'stream-table' } satisfies GameData,
  },
  { path: '**', redirectTo: 'home' },
];
