# Migrate UIKit to Federated MFE

## Planning

- [x] Research existing MFE patterns (mfe-dashboard, mfe-settings)
- [x] Identify UIKit component dependencies (services, LayoutService)
- [x] Write implementation plan
- [x] Get user approval on plan

## Execution

- [x] Create `projects/mfe-uikit` project structure (bootstrap files, configs)
- [x] Copy UIKit components + dependent services
- [x] Create `federation.config.js` exposing `./Routes`
- [x] Add `mfe-uikit` project to `angular.json` (port 4203)
- [x] Update shell: replace `loadChildren` with `loadRemoteModule` in `app.routes.ts`
- [x] Add `mfe-uikit` to `federation.manifest.json`
- [x] Add Docker service to `docker-compose.dev.yml`
- [x] Add nginx upstream to `nginx/gateway.conf`
- [x] Delete `projects/shell/src/app/pages/uikit/` folder

## Verification

- [/] Verify file structure and configurations
- [ ] Rebuild Docker containers and verify all MFEs load
