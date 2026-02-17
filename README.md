# 🏗️ Angular Module Federation – Docker Compose

> This project was vibed coded using antigravity, claude opus 4.6 and gemini 3.0 pro

Micro-Frontend-Architektur mit **Angular 21**, **Native Federation** und **Docker Compose**.

> **Zero-Install**: `docker compose up --build` – keine lokale Node/Angular-Installation nötig.

## Architektur

```
┌──────────────────────────────────────────────────┐
│              Nginx Gateway (:80)                 │
│                                                  │
│  /               → Shell (:4200)                 │
│  /mfe-dashboard/ → Dashboard MFE (:4201)         │
│  /mfe-settings/  → Settings MFE (:4202)          │
│  /mfe-uikit/     → UIKit MFE (:4203)             │
└──────────────────────────────────────────────────┘
```

| Service       | Port | Beschreibung                  |
| ------------- | ---- | ----------------------------- |
| **Gateway**   | 80   | Nginx Reverse Proxy           |
| **Shell**     | 4200 | Host-App mit Layout + Routing |
| **Dashboard** | 4201 | Remote MFE – Statistik-Karten |
| **Settings**  | 4202 | Remote MFE – Einstellungen    |
| **UIKit**     | 4203 | Remote MFE – UI-Komponenten   |

## Quick Start

```bash
# Alles bauen und starten
docker compose up --build

# Im Browser öffnen
open http://localhost
```

## Development with Docker (Live Reload)

Für die aktive Entwicklung mit **Hot-Reload** innerhalb der Container:

```bash
# Startet die Dev-Umgebung (ng serve)
docker compose -f docker-compose.dev.yml up --build
```

### Features der Dev-Umgebung

- **Live Reload**: Änderungen an `src/` Dateien werden sofort in den Container gespiegelt (Volume Mounts).
- **Shared UI Watcher**: Ein eigener Container überwacht Änderungen in `projects/shared-ui` und baut die Library automatisch neu.
- **Port-Mapping**:
  - Shell: [http://localhost:4200](http://localhost:4200)
  - Dashboard: [http://localhost:4201](http://localhost:4201)
  - Settings: [http://localhost:4202](http://localhost:4202)
  - UIKit: [http://localhost:4203](http://localhost:4203)

> **Hinweis**: Da `ng serve` im Polling-Modus läuft (notwendig für Docker auf Mac/Windows), kann der Reload 1-2 Sekunden verzögert sein.

## Production Workflows

### Einzelnen Container neu bauen (Production)

```bash
docker compose up --build mfe-dashboard
```

### Logs eines Containers prüfen

```bash
docker compose logs -f shell
```

### Alles stoppen und aufräumen

```bash
docker compose down
```

### Lokale Entwicklung (ohne Docker)

```bash
npm install

# Shared-UI Library bauen (Voraussetzung)
npx ng build shared-ui --watch

# In separaten Terminals:
npx ng serve shell --port 4200
npx ng serve mfe-dashboard --port 4201
npx ng serve mfe-settings --port 4202
npx ng serve mfe-uikit --port 4203
```

## Tech Stack

| Technologie                           | Version |
| ------------------------------------- | ------- |
| Angular                               | 21.x    |
| @angular-architects/native-federation | 21.x    |
| Node.js (Docker)                      | 22      |
| Nginx                                 | 1.27    |
| Tailwind CSS                          | 3.x     |
| PrimeNG + Tailwind                    | 21.x    |
| ESLint + angular-eslint               | 21.x    |
| Prettier                              | 3.x     |
| Vitest                                | 4.x     |
| lodash                                | 4.x     |
| luxon                                 | 3.x     |

## Code Quality

```bash
# Linting
npm run lint

# Formatting
npm run format

# Tests
npm run test
```

## Shared Dependencies

Über `shareAll()` in `federation.config.js` teilen sich alle MFEs folgende Libraries (kein doppelter Download im Browser):

- `@angular/core`, `@angular/common`, `@angular/router`
- `rxjs`
- `lodash`, `luxon`
- `shared-ui` (ExampleLinkComponent)

## Projektstruktur

```
angular-mfe-workspace/
├── docker-compose.yml            # Production (Nginx static)
├── docker-compose.dev.yml        # Development (ng serve + watch)
├── Dockerfile                    # Multi-Stage (Node → Nginx)
├── Dockerfile.dev                # Dev (ng serve mit Polling)
├── nginx/
│   ├── app.conf                  # Nginx-Config pro App
│   └── gateway.conf              # Reverse Proxy
├── projects/
│   ├── shell/                    # Host-App
│   ├── mfe-dashboard/            # Remote 1
│   ├── mfe-settings/             # Remote 2
│   ├── mfe-uikit/                # Remote 3
│   └── shared-ui/                # Shared Library
├── eslint.config.js
├── .prettierrc
└── package.json
```
