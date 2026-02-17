import { Component } from '@angular/core';
import { ExampleLinkComponent } from 'shared-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExampleLinkComponent],
  template: `
    <div class="settings-container">
      <div class="settings-header">
        <h2>⚙️ Settings</h2>
        <p class="subtitle">MFE Remote — Loaded via Native Federation</p>
      </div>

      <div class="settings-form">
        <div class="form-group">
          <label for="username">Username</label>
          <input id="username" type="text" value="admin" readonly />
        </div>
        <div class="form-group">
          <label for="email">E-Mail</label>
          <input id="email" type="email" value="admin&#64;example.com" readonly />
        </div>
        <div class="form-group">
          <label for="theme">Theme</label>
          <select id="theme">
            <option>Dark Mode</option>
            <option>Light Mode</option>
          </select>
        </div>
        <div class="form-group">
          <label for="lang">Language</label>
          <select id="lang">
            <option>Deutsch</option>
            <option>English</option>
          </select>
        </div>
      </div>

      <div class="settings-nav">
        <lib-example-link url="/mfe-dashboard" label="📊 Go to Dashboard" />
      </div>
    </div>
  `,
  styles: `
    .settings-container {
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

    .settings-header h2 {
      margin: 0 0 0.25rem;
      font-size: 1.6rem;
      color: #fff;
    }

    .subtitle {
      margin: 0;
      font-size: 0.85rem;
      color: #888;
    }

    .settings-form {
      max-width: 480px;
      margin: 2rem 0;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .form-group label {
      font-size: 0.85rem;
      color: #aaa;
      font-weight: 500;
    }

    .form-group input,
    .form-group select {
      padding: 0.625rem 0.875rem;
      border-radius: 8px;
      border: 1px solid #333;
      background: #1e1e3f;
      color: #e0e0e0;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .form-group input:focus,
    .form-group select:focus {
      border-color: #667eea;
    }

    .settings-nav {
      margin-top: 2rem;
    }
  `,
})
export class App {
  title = 'mfe-settings';
}
