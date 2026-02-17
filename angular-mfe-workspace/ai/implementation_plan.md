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
