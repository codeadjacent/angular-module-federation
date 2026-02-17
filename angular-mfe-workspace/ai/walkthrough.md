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
