# Walkthrough: Angular 21 Module Federation + Docker Compose

## Was wurde gebaut

Eine vollständige Micro-Frontend-Architektur mit **Angular 21**, **Native Federation**, und **Docker Compose** – eine "Zero-Install"-Umgebung.

## Erstellte Dateien

### Angular Workspace

| Datei/Ordner                                                                                                                       | Beschreibung                                |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| [angular.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/angular.json)                      | Workspace-Config mit 4 Projekten            |
| [projects/shell/](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell)                 | Host-App mit Header-Navigation              |
| [projects/mfe-dashboard/](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-dashboard) | Remote MFE – Dashboard mit Statistik-Karten |
| [projects/mfe-settings/](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/mfe-settings)   | Remote MFE – Einstellungs-Formulare         |
| [projects/shared-ui/](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shared-ui)         | Shared Library mit `ExampleLinkComponent`   |

### Key Files

| Datei                                                                                                                                                              | Beschreibung                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| [example-link.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shared-ui/src/lib/example-link.ts)                     | Shared `ExampleLinkComponent` – Navigations-Links |
| [app.routes.ts](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/src/app/app.routes.ts)                             | Shell-Routing mit `loadRemoteModule()`            |
| [federation.manifest.json](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/projects/shell/public/assets/federation.manifest.json) | Remote-URL-Manifest                               |
| [eslint.config.js](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/eslint.config.js)                                              | ESLint flat config mit Prettier                   |
| [.prettierrc](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/.prettierrc)                                                        | Prettier-Konfiguration                            |

### Docker

| Datei                                                                                                                     | Beschreibung                                    |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Dockerfile](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/Dockerfile)                 | Multi-Stage: Node 22 Build → Nginx 1.27         |
| [docker-compose.yml](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/docker-compose.yml) | 4 Services: shell, dashboard, settings, gateway |
| [nginx/app.conf](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/nginx/app.conf)         | SPA-Fallback + CORS + Smart Caching             |
| [nginx/gateway.conf](file:///Users/hanche/development/angular-module-federation/angular-mfe-workspace/nginx/gateway.conf) | Reverse Proxy zu allen MFEs                     |

## Verifikation

### Docker Build & Deploy – ✅ Erfolgreich

```
✔ angular-mfe-workspace-shell          Built
✔ angular-mfe-workspace-mfe-dashboard  Built
✔ angular-mfe-workspace-mfe-settings   Built
```

### HTTP Endpoints – ✅ Alle 200

| Endpoint                   | Status |
| -------------------------- | ------ |
| Shell (localhost:4200)     | 200    |
| Dashboard (localhost:4201) | 200    |
| Settings (localhost:4202)  | 200    |
| Gateway (localhost:80)     | 200    |
| Gateway → /mfe-dashboard/  | 200    |
| Gateway → /mfe-settings/   | 200    |

### Browser – ✅ Shell rendert MFE

![Shell mit Dashboard MFE geladen](/Users/hanche/.gemini/antigravity/brain/a2c710ca-68ac-4abc-bd2c-eed33e9f3e12/shell_page_verification_1771343104817.png)

Die Shell zeigt:

- Header mit "Micro-Frontend Shell" und 2 `ExampleLinkComponent`-Links (Dashboard, Settings)
- Dashboard MFE dynamisch geladen via Native Federation
- Cross-Navigation-Link "Go to Settings"
- Footer "Angular Module Federation — Docker Compose"

![Browser Aufnahme des Starts](/Users/hanche/.gemini/antigravity/brain/a2c710ca-68ac-4abc-bd2c-eed33e9f3e12/mfe_browser_test_1771343084318.webp)
