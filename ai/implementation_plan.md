# Migrate Dashboard to mfe-dashboard

Move `{ path: '', component: Dashboard }` (and its widgets) out of the **shell** into the existing **mfe-dashboard** remote, so the dashboard is loaded via Native Federation like the other MFEs.

## Proposed Changes

### mfe-dashboard — new files

#### [NEW] [dashboard.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/src/app/pages/dashboard/dashboard.ts)

Copy from `shell/src/app/pages/dashboard/dashboard.ts` — adjust import paths to use the `@/*` alias pointing at `mfe-dashboard/src/*`.

#### [NEW] components (5 files)

Copy the 5 widget files from `shell` → `mfe-dashboard/src/app/pages/dashboard/components/`:

| File                     | Notes                                         |
| ------------------------ | --------------------------------------------- |
| `statswidget.ts`         | Self-contained                                |
| `recentsaleswidget.ts`   | Imports `ProductService` — path alias changes |
| `bestsellingwidget.ts`   | Self-contained                                |
| `revenuestreamwidget.ts` | Imports `LayoutService` — needs service copy  |
| `notificationswidget.ts` | Self-contained                                |

#### [NEW] [product.service.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/src/app/pages/service/product.service.ts)

Copy from `shell/src/app/pages/service/product.service.ts` (no external deps, just static data).

#### [NEW] [layout.service.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/src/app/layout/service/layout.service.ts)

Copy from `shell/src/app/layout/service/layout.service.ts` (self-contained Angular service).

---

### mfe-dashboard — modified files

#### [MODIFY] [app.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/src/app/app.ts)

Replace the current placeholder content with the `Dashboard` component. The `App` class will simply render `<app-dashboard />`.

#### [MODIFY] [tsconfig.app.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/tsconfig.app.json)

Add `"paths": { "@/*": ["./src/*"] }` to match the shell's alias convention.

---

### shell — modified files

#### [MODIFY] [app.routes.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/src/app/app.routes.ts)

```diff
-import { Dashboard } from './pages/dashboard/dashboard';
 ...
-      { path: '', component: Dashboard },
+      {
+        path: '',
+        loadComponent: () => loadRemoteModule('mfe-dashboard', './Component').then((m) => m.App),
+      },
-      {
-        path: 'mfe-dashboard',
-        loadComponent: () => loadRemoteModule('mfe-dashboard', './Component').then((m) => m.App),
-      },
```

The old `mfe-dashboard` route entry is removed since `''` now serves the same remote.

---

### shell — deleted files

#### [DELETE] shell/src/app/pages/dashboard/

Remove the entire dashboard folder (the component + 5 widgets) since it now lives in `mfe-dashboard`.

## Verification Plan

### Automated Tests

Build both projects to confirm no compilation errors:

```bash
cd /Users/hanche/development/angular-module-federation/angular-mfe-workspace
npx ng build mfe-dashboard --configuration=development
npx ng build shell --configuration=development
```

### Manual Verification

1. Open `http://localhost:8000` in a browser — the dashboard (stats, sales table, charts, notifications) should render at the root path.
2. Verify styling and data match the original shell-hosted dashboard.

---

# Migrate UIKit to mfe-uikit

Move `{ path: 'uikit', loadChildren: () => import('./pages/uikit/uikit.routes') }` from the **shell** into a new **mfe-uikit** remote, exposing `./Routes` (the child route array) so the shell loads all 15 UIKit demo pages via federation.

## Design Decisions

- **Exposes `./Routes` instead of `./Component`**: Unlike `mfe-dashboard`/`mfe-settings` which expose a single component, `mfe-uikit` exposes the route array because UIKit has 15 sub-routes. The shell uses `loadChildren` → `loadRemoteModule('mfe-uikit', './Routes').then(m => m.default)`.
- **Relative imports**: esbuild (used by federation builder) does not resolve TypeScript `@/*` path aliases, so all copied components use relative imports (`../service/...`, `../../layout/service/...`).

## Proposed Changes

### mfe-uikit — new project

#### [NEW] [federation.config.js](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-uikit/federation.config.js)

`name: 'mfe-uikit'`, `exposes: { './Routes': '...uikit.routes.ts' }`, same `shared`/`skip`/`features` as other MFEs.

#### [NEW] Scaffolding files

| File                    | Purpose                                  |
| ----------------------- | ---------------------------------------- |
| `src/main.ts`           | `initFederation()` → bootstrap           |
| `src/bootstrap.ts`      | `bootstrapApplication(App, appConfig)`   |
| `src/app/app.ts`        | Root component with `<router-outlet />`  |
| `src/app/app.config.ts` | PrimeNG, animations, HttpClient          |
| `src/app/app.routes.ts` | Standalone routes loading UIKit children |
| `src/index.html`        | HTML entry                               |
| `src/styles.scss`       | Tailwind imports                         |
| `tsconfig.app.json`     | `@/*` path alias                         |
| `tsconfig.spec.json`    | Test config                              |

#### Copied from shell (with relative import rewrites)

- `src/app/pages/uikit/` — 15 demo components + `uikit.routes.ts`
- `src/app/pages/service/` — `product`, `customer`, `country`, `node`, `photo` services
- `src/app/layout/service/layout.service.ts` — compile-time dependency for `chartdemo.ts`

---

### shell — modified files

#### [MODIFY] [app.routes.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/src/app/app.routes.ts)

```diff
-{ path: 'uikit', loadChildren: () => import('./pages/uikit/uikit.routes') },
+{
+  path: 'uikit',
+  loadChildren: () => loadRemoteModule('mfe-uikit', './Routes').then((m) => m.default),
+},
```

Also fixed `{ path: '**', redirectTo: '/notfound' }` (absolute path) to prevent infinite redirect.

#### [MODIFY] [federation.manifest.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/public/assets/federation.manifest.json)

Added `"mfe-uikit": "http://localhost:4203/remoteEntry.json"`.

---

### shell — deleted files

#### [DELETE] shell/src/app/pages/uikit/

Entire folder removed (now in `mfe-uikit`).

---

### Workspace & infrastructure

#### [MODIFY] [angular.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/angular.json)

Added `mfe-uikit` project (port 4203) with `build`/`serve`/`esbuild`/`serve-original` targets.

#### [MODIFY] [docker-compose.dev.yml](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/docker-compose.dev.yml)

Added `mfe-uikit` service on port 4203 + gateway `depends_on`.

#### [MODIFY] [gateway.conf](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/nginx/gateway.conf)

Added `uikit_upstream` + `/mfe-uikit/` location block.

#### [MODIFY] [README.md](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/README.md)

Added `mfe-uikit` to architecture diagram, service table, port mapping, local dev commands, and project structure.

## Verification Plan

```bash
docker compose -f docker-compose.dev.yml down
docker compose -f docker-compose.dev.yml up --watch --build
```

Then verify at `http://localhost:4200/uikit/button`.
