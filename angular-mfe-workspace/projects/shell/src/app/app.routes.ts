import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'mfe-dashboard',
    loadComponent: () => loadRemoteModule('mfe-dashboard', './Component').then((m) => m.App),
  },
  {
    path: 'mfe-settings',
    loadComponent: () => loadRemoteModule('mfe-settings', './Component').then((m) => m.App),
  },
  {
    path: '',
    redirectTo: 'mfe-dashboard',
    pathMatch: 'full',
  },
];
