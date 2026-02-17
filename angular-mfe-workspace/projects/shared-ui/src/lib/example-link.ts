import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'lib-example-link',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a [routerLink]="url()" class="example-link">
      {{ label() }}
    </a>
  `,
  styles: `
    .example-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1.25rem;
      border-radius: 8px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
      text-decoration: none;
      font-weight: 500;
      font-size: 0.9rem;
      transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    }

    .example-link:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(102, 126, 234, 0.5);
    }

    .example-link:active {
      transform: translateY(0);
    }
  `,
})
export class ExampleLinkComponent {
  url = input.required<string>();
  label = input.required<string>();
}
