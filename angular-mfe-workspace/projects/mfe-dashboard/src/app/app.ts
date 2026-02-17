import { Component } from '@angular/core';
import { Dashboard } from './pages/dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Dashboard],
  template: `<app-dashboard />`,
})
export class App {
  title = 'mfe-dashboard';
}
