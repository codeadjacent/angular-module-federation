import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { AppLayout } from './layout/component/app.layout';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', component: Dashboard },
      {
        path: 'mfe-dashboard',
        loadComponent: () => loadRemoteModule('mfe-dashboard', './Component').then((m) => m.App),
      },
      {
        path: 'mfe-settings',
        loadComponent: () => loadRemoteModule('mfe-settings', './Component').then((m) => m.App),
      },
      { path: 'uikit', loadChildren: () => import('./pages/uikit/uikit.routes') },
      {
        path: 'documentation',
        loadComponent: () =>
          import('./pages/documentation/documentation').then((m) => m.Documentation),
      },
      { path: 'pages', loadChildren: () => import('./pages/pages.routes') },
    ],
  },
  {
    path: 'landing',
    loadComponent: () => import('./pages/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'notfound',
    loadComponent: () => import('./pages/notfound/notfound').then((m) => m.Notfound),
  },
  { path: 'auth', loadChildren: () => import('./pages/auth/auth.routes') },
  { path: '**', redirectTo: 'notfound' },
];
