import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExampleLinkComponent } from 'shared-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ExampleLinkComponent],
  template: `
    <div class="shell-container">
      <header class="shell-header">
        <h1>🏠 Micro-Frontend Shell</h1>
        <nav class="shell-nav">
          <lib-example-link url="/mfe-dashboard" label="📊 Dashboard" />
          <lib-example-link url="/mfe-settings" label="⚙️ Settings" />
        </nav>
      </header>
      <main class="shell-content">
        <router-outlet />
      </main>
      <footer class="shell-footer">
        <p>Angular Module Federation &mdash; Docker Compose</p>
      </footer>
    </div>
  `,
  styles: `
    .shell-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      font-family: 'Inter', 'Segoe UI', sans-serif;
      background: #0f0f23;
      color: #e0e0e0;
    }

    .shell-header {
      background: linear-gradient(135deg, #1a1a3e 0%, #2d2d6e 100%);
      padding: 1.5rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
    }

    .shell-header h1 {
      margin: 0;
      font-size: 1.4rem;
      font-weight: 600;
      color: #fff;
    }

    .shell-nav {
      display: flex;
      gap: 1rem;
    }

    .shell-content {
      flex: 1;
      padding: 2rem;
    }

    .shell-footer {
      text-align: center;
      padding: 1rem;
      font-size: 0.8rem;
      color: #666;
      border-top: 1px solid #1a1a3e;
    }
  `,
})
export class App {
  title = 'shell';
}
