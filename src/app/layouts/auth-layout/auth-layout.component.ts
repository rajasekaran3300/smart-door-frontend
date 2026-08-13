import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="auth-shell">
      <div class="auth-card">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .auth-shell {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1a237e, #283593);
      padding: var(--space-4);
      box-sizing: border-box;
    }
    .auth-card {
      background: white;
      border-radius: 16px;
      /* Fluid padding: comfortable on desktop, doesn't crowd the 320px floor */
      padding: clamp(24px, 5vw, 40px);
      width: 100%;
      max-width: 420px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      box-sizing: border-box;
    }
  `]
})
export class AuthLayoutComponent {}
