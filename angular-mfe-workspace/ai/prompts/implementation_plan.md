# Angular 21 Module Federation – Micro-Frontend Architecture mit Docker Compose

Eine vollständig Docker-orchestrierte Micro-Frontend-Architektur auf Basis von Angular Native Federation. Ziel: **Zero-Install**-Entwicklungsumgebung – `docker compose up` genügt.

## User Review Required

> [!IMPORTANT]
> **Angular-Version**: Wir verwenden **Angular 21** (CLI 21.x) mit dem esbuild-basierten Application Builder und `@angular-architects/native-federation`. Native Federation nutzt ECMAScript Modules und Import Maps – zukunftssicher und build-tool-unabhängig. Angular 21 bringt Zoneless Change Detection als Default und Vitest als Standard-Testframework mit.

> [!IMPORTANT]
> **Monorepo vs. Polyrepo**: Der Plan sieht eine **Monorepo-Struktur** vor (ein einzelnes Repository mit allen Apps und Libraries). Dies vereinfacht die lokale Entwicklung und das Docker-Setup erheblich. Für ein Polyrepo wäre ein anderer Docker-Ansatz nötig.

> [!WARNING]
> **Port-Zuordnungen**: Shell (4200), Dashboard-MFE (4201), Settings-MFE (4202), Reverse-Proxy/Gateway (80). Diese Ports müssen auf dem Entwickler-Rechner frei sein.

---

## Architektur-Übersicht

```mermaid
graph TB
    subgraph Docker Compose Network
        GW["Nginx Gateway\n:80"]
        SHELL["Shell App\n(Nginx :4200)"]
        MFE1["MFE Dashboard\n(Nginx :4201)"]
        MFE2["MFE Settings\n(Nginx :4202)"]
    end

    Browser --> GW
    GW -->|"/"| SHELL
    GW -->|"/mfe-dashboard/*"| MFE1
    GW -->|"/mfe-settings/*"| MFE2
    SHELL -.->|"loadRemoteModule()"| MFE1
    SHELL -.->|"loadRemoteModule()"| MFE2
```

---

## Proposed Changes

### 1. Angular Workspace & Apps

Scaffolding eines Angular-Monorepos mit CLI.

#### [NEW] `angular.json` (Workspace Root)

- Erstellt via `ng new angular-mfe-workspace --create-application=false`
- Enthält Projekte: `shell`, `mfe-dashboard`, `mfe-settings`

#### [NEW] `projects/shell/` – Host-Applikation

- Erstellt via `ng generate application shell --routing --style=scss --skip-tests`
- Konfiguration als Federation Host:
  - `federation.config.js`: Definiert Remotes und Shared Deps
  - `main.ts`: `initFederation()` mit Remote-Manifest
  - Lazy Routes laden Remote-Module dynamisch via `loadRemoteModule()`
- Enthält Layout (Header/Sidebar/Footer) und Navigation
- **Nutzt `ExampleLinkComponent`** aus `shared-ui` für 2 Links:
  - Link zu Dashboard (`/mfe-dashboard`)
  - Link zu Settings (`/mfe-settings`)

#### [NEW] `projects/mfe-dashboard/` – Remote-App 1

- Erstellt via `ng generate application mfe-dashboard --routing --style=scss --skip-tests`
- Konfiguration als Federation Remote:
  - `federation.config.js`: Exponiert `DashboardModule`
  - Eigene Routing-Definitionen (Child Routes)
- Beispiel-Dashboard-Component mit Karten und Daten
- **Nutzt `ExampleLinkComponent`** für Link zu Settings (`/mfe-settings`)

#### [NEW] `projects/mfe-settings/` – Remote-App 2

- Erstellt via `ng generate application mfe-settings --routing --style=scss --skip-tests`
- Konfiguration als Federation Remote:
  - `federation.config.js`: Exponiert `SettingsModule`
- Beispiel-Settings-Formulare
- **Nutzt `ExampleLinkComponent`** für Link zu Dashboard (`/mfe-dashboard`)

#### [NEW] `projects/shared-ui/` – Shared Library

- Erstellt via `ng generate library shared-ui`
- In `federation.config.js` aller Apps als Shared Dependency registriert
- Vermeidet redundante Downloads im Browser
- **Kernkomponente: `ExampleLinkComponent`**
  - Standalone-Component mit `@Input() url: string` und `@Input() label: string`
  - Rendert einen gestylten Link, der per `routerLink` innerhalb der Shell navigiert
  - Wird von Shell, Dashboard und Settings importiert für Cross-Navigation

#### [NEW] Code Quality & Testing Tooling

- **ESLint**: `ng add @angular-eslint/schematics` – konfiguriert ESLint für alle Projekte im Workspace
- **Prettier**: Installation von `prettier` und `eslint-config-prettier` – `.prettierrc` und `.prettierignore` im Root
- **Vitest**: Ist in Angular 21 der Default-Testrunner (via `@angular/build:unit-test` Builder). Konfiguration über `vite.config.mts` pro Projekt
- **Zusätzliche Libraries**:
  - `lodash` + `@types/lodash` – Utility-Funktionen
  - `luxon` + `@types/luxon` – Datums-/Zeitverarbeitung
  - Beide werden in `federation.config.js` als Shared Dependencies registriert

---

### 2. Docker-Infrastruktur

#### [NEW] `Dockerfile` (Multi-Stage, Root)

Ein gemeinsames Multi-Stage Dockerfile für alle Apps:

```dockerfile
# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG PROJECT_NAME=shell
RUN npx ng build ${PROJECT_NAME} --configuration=production

# Stage 2: Serve via Nginx
FROM nginx:alpine
ARG PROJECT_NAME=shell
COPY --from=builder /app/dist/${PROJECT_NAME}/browser /usr/share/nginx/html
COPY nginx/app.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

- Build-Argument `PROJECT_NAME` ermöglicht Wiederverwendung für alle Apps
- Layer-Caching: `package*.json` wird separat kopiert → `npm ci` wird gecacht

#### [NEW] `nginx/app.conf` – Nginx-Config für einzelne Apps

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # CORS headers für Module Federation
    add_header Access-Control-Allow-Origin *;
    add_header Access-Control-Allow-Methods "GET, OPTIONS";
}
```

#### [NEW] `nginx/gateway.conf` – Reverse-Proxy-Konfiguration

```nginx
upstream shell    { server shell:80; }
upstream dashboard { server mfe-dashboard:80; }
upstream settings  { server mfe-settings:80; }

server {
    listen 80;

    location /mfe-dashboard/ {
        proxy_pass http://dashboard/;
    }
    location /mfe-settings/ {
        proxy_pass http://settings/;
    }
    location / {
        proxy_pass http://shell/;
    }
}
```

#### [NEW] `docker-compose.yml`

```yaml
services:
  shell:
    build:
      context: .
      args:
        PROJECT_NAME: shell
    ports: ["4200:80"]
    networks: [mfe-network]

  mfe-dashboard:
    build:
      context: .
      args:
        PROJECT_NAME: mfe-dashboard
    ports: ["4201:80"]
    networks: [mfe-network]

  mfe-settings:
    build:
      context: .
      args:
        PROJECT_NAME: mfe-settings
    ports: ["4202:80"]
    networks: [mfe-network]

  gateway:
    image: nginx:alpine
    volumes:
      - ./nginx/gateway.conf:/etc/nginx/conf.d/default.conf
    ports: ["80:80"]
    depends_on: [shell, mfe-dashboard, mfe-settings]
    networks: [mfe-network]

networks:
  mfe-network:
    driver: bridge
```

#### [NEW] `.dockerignore`

```
node_modules
dist
.angular
.git
*.md
```

---

### 3. Dokumentation

#### [NEW] `README.md`

- Architekturdiagramm (Mermaid)
- Quick-Start: `docker compose up --build`
- Port-Übersicht
- Debugging-Workflows (Logs, einzelne Container neustarten)
- Erklärung der Shared-Dependencies-Strategie
- Hinweise zur CI/CD-Integration

---

## Verification Plan

### Automatisierte Tests (Docker Build & Start)

1. **Build-Verifizierung**:

   ```bash
   docker compose build
   ```

   Alle 3 Apps müssen ohne Fehler gebaut werden.

2. **Container-Start**:

   ```bash
   docker compose up -d
   ```

   Alle 4 Container (shell, mfe-dashboard, mfe-settings, gateway) müssen im Status `running` sein:

   ```bash
   docker compose ps
   ```

3. **HTTP-Erreichbarkeit prüfen**:

   ```bash
   curl -s -o /dev/null -w "%{http_code}" http://localhost:4200  # Shell → 200
   curl -s -o /dev/null -w "%{http_code}" http://localhost:4201  # Dashboard → 200
   curl -s -o /dev/null -w "%{http_code}" http://localhost:4202  # Settings → 200
   curl -s -o /dev/null -w "%{http_code}" http://localhost:80    # Gateway → 200
   ```

4. **Gateway-Routing prüfen**:
   ```bash
   curl -s http://localhost/mfe-dashboard/ | grep -q "<app-root>" && echo "OK" || echo "FAIL"
   curl -s http://localhost/mfe-settings/  | grep -q "<app-root>" && echo "OK" || echo "FAIL"
   ```

### Manuelle Browser-Verifizierung

1. Öffne `http://localhost` im Browser
2. Prüfe: Shell-Layout (Header, Sidebar) wird angezeigt
3. Navigiere zum Dashboard-Link → Dashboard-MFE wird dynamisch geladen
4. Navigiere zum Settings-Link → Settings-MFE wird dynamisch geladen
5. Öffne Browser-DevTools → Network-Tab: Shared Libraries (z.B. `@angular/core`) werden **nicht** doppelt geladen
6. Prüfe: Keine CORS-Fehler in der Konsole

### Aufräumen

```bash
docker compose down
```
