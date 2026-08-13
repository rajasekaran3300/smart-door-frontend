import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-splash',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="splash">
      <h1>🔒 Smart Door Security</h1>
      <mat-spinner diameter="40"></mat-spinner>
    </div>
  `,
  styles: [`
    .splash {
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 24px;
      background: #1a237e;
      color: white;
    }
  `]
})
export class SplashComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    setTimeout(() => {
      this.router.navigate([this.auth.isLoggedIn() ? '/dashboard' : '/login']);
    }, 800);
  }
}
