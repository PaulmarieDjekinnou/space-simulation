import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./solar-system/solar-system-view').then((m) => m.SolarSystemView),
  },
];
