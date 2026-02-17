# Dashboard → mfe-dashboard Migration

## What Changed

### New files in `mfe-dashboard`

| Path                                                        | Source                    |
| ----------------------------------------------------------- | ------------------------- |
| `src/app/pages/dashboard/dashboard.ts`                      | Copied from shell         |
| `src/app/pages/dashboard/components/statswidget.ts`         | Copied                    |
| `src/app/pages/dashboard/components/recentsaleswidget.ts`   | Copied, import path fixed |
| `src/app/pages/dashboard/components/bestsellingwidget.ts`   | Copied                    |
| `src/app/pages/dashboard/components/revenuestreamwidget.ts` | Copied, import path fixed |
| `src/app/pages/dashboard/components/notificationswidget.ts` | Copied                    |
| `src/app/pages/service/product.service.ts`                  | Copied                    |
| `src/app/layout/service/layout.service.ts`                  | Copied                    |

### Modified files

- [app.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/src/app/app.ts) — now renders `<app-dashboard />`
- [tsconfig.app.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard/tsconfig.app.json) — added `@/*` path alias
- [app.routes.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/src/app/app.routes.ts) — `''` path now `loadRemoteModule('mfe-dashboard')`, removed redundant `/mfe-dashboard` route

### Deleted

- `shell/src/app/pages/dashboard/` (entire folder)

## Issue Encountered

Native Federation's esbuild step cannot resolve TypeScript `@/*` path aliases. Fixed by converting to relative imports in the two affected widgets.

## Build Verification

Both projects compile cleanly:

```
✔ mfe-dashboard → dist/mfe-dashboard (1.05s)
✔ shell         → dist/shell         (3.78s)
```

---

# UIKit → mfe-uikit Migration

## What Changed

### New project: `projects/mfe-uikit/`

| Path                                       | Purpose                                               |
| ------------------------------------------ | ----------------------------------------------------- |
| `federation.config.js`                     | Exposes `./Routes` → `uikit.routes.ts`                |
| `src/main.ts`                              | Federation init entry point                           |
| `src/bootstrap.ts`                         | Angular bootstrap                                     |
| `src/app/app.ts`                           | Root component with `<router-outlet />`               |
| `src/app/app.config.ts`                    | PrimeNG, animations, HttpClient                       |
| `src/app/app.routes.ts`                    | Standalone routes (imports UIKit children)            |
| `src/index.html` / `src/styles.scss`       | Standard scaffolding                                  |
| `tsconfig.app.json` / `tsconfig.spec.json` | TypeScript config with `@/*` path alias               |
| `src/app/pages/uikit/`                     | 15 UIKit demo components + routes (copied from shell) |
| `src/app/pages/service/`                   | 5 services: product, customer, country, node, photo   |
| `src/app/layout/service/layout.service.ts` | Compile-time copy for `chartdemo.ts`                  |

### Modified files

| File                                                                                                                                                               | Change                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| [app.routes.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/src/app/app.routes.ts)                             | `loadChildren` → `loadRemoteModule('mfe-uikit', './Routes')` |
| [federation.manifest.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/public/assets/federation.manifest.json) | Added `mfe-uikit` → port 4203                                |
| [angular.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/angular.json)                                                      | Added `mfe-uikit` project (port 4203)                        |
| [docker-compose.dev.yml](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/docker-compose.dev.yml)                                  | Added `mfe-uikit` service + gateway dependency               |
| [gateway.conf](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/nginx/gateway.conf)                                                | Added `uikit_upstream` + `/mfe-uikit/` location              |
| [README.md](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/README.md)                                                            | Added mfe-uikit to all sections                              |

### Deleted

- `shell/src/app/pages/uikit/` (entire folder — moved to MFE)

## Issues Encountered

1. **esbuild path aliases**: Same as dashboard — federation's esbuild cannot resolve `@/*` path aliases. Fixed by rewriting all `@/app/...` imports to relative paths (`../service/...`, `../../layout/service/...`).
2. **Infinite redirect**: Shell's `{ path: '**', redirectTo: 'notfound' }` caused an infinite redirect loop. Fixed by using absolute path: `redirectTo: '/notfound'`.

## Build Verification

```
✔ mfe-uikit builds and serves on port 4203
✔ shell rebuilds with remote module loading for uikit routes
✔ All 4 services start in Docker Compose
```
