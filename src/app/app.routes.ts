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
  {
    path: 'weather',
    title: 'Frog – Weather',
    loadComponent: () => import('./pages/weather/weather').then((m) => m.Weather),
  },
  {
    path: 'departures',
    title: 'Frog – Departures',
    loadComponent: () => import('./pages/departures/departures').then((m) => m.Departures),
  },
  {
    path: 'water-hammer',
    title: 'Frog – Water hammer',
    loadComponent: () => import('./pages/water-hammer/water-hammer').then((m) => m.WaterHammer),
  },
  {
    path: 'surge-tank',
    title: 'Frog – Surge tank',
    loadComponent: () => import('./pages/surge-tank/surge-tank').then((m) => m.SurgeTank),
  },
  {
    path: 'channel-flow',
    title: 'Frog – Channel flow',
    loadComponent: () => import('./pages/channel-flow/channel-flow').then((m) => m.ChannelFlow),
  },
  {
    path: 'weir',
    title: 'Frog – Weir',
    loadComponent: () => import('./pages/weir/weir').then((m) => m.Weir),
  },
  {
    path: 'frame',
    title: 'Frog – Frame',
    loadComponent: () => import('./pages/frame/frame').then((m) => m.FramePage),
  },
  { path: '**', redirectTo: 'home' },
];
