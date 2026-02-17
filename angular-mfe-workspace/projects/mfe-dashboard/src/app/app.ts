import { Component } from '@angular/core';
import { ExampleLinkComponent } from 'shared-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExampleLinkComponent],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h2>📊 Dashboard</h2>
        <p class="subtitle">MFE Remote — Loaded via Native Federation</p>
      </div>

      <div class="dashboard-cards">
        <div class="card">
          <div class="card-icon">👥</div>
          <div class="card-value">1,284</div>
          <div class="card-label">Active Users</div>
        </div>
        <div class="card">
          <div class="card-icon">📈</div>
          <div class="card-value">42.5k</div>
          <div class="card-label">Page Views</div>
        </div>
        <div class="card">
          <div class="card-icon">⚡</div>
          <div class="card-value">98.2%</div>
          <div class="card-label">Uptime</div>
        </div>
      </div>

      <div class="dashboard-nav">
        <lib-example-link url="/mfe-settings" label="⚙️ Go to Settings" />
      </div>
    </div>
  `,
  styles: `
    .dashboard-container {
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .dashboard-header h2 {
      margin: 0 0 0.25rem;
      font-size: 1.6rem;
      color: #fff;
    }

    .subtitle {
      margin: 0;
      font-size: 0.85rem;
      color: #888;
    }

    .dashboard-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }

    .card {
      background: linear-gradient(135deg, #1e1e3f 0%, #2a2a5e 100%);
      border-radius: 12px;
      padding: 1.5rem;
      text-align: center;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
      transition: transform 0.2s ease;
    }

    .card:hover {
      transform: translateY(-4px);
    }

    .card-icon {
      font-size: 2rem;
      margin-bottom: 0.75rem;
    }

    .card-value {
      font-size: 2rem;
      font-weight: 700;
      color: #667eea;
    }

    .card-label {
      font-size: 0.85rem;
      color: #999;
      margin-top: 0.25rem;
    }

    .dashboard-nav {
      margin-top: 2rem;
    }
  `,
})
export class App {
  title = 'mfe-dashboard';
}
