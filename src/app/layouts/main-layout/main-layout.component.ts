import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth.service';
import { TokenStorageService } from '../../core/services/token-storage.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule, RouterLink, RouterLinkActive, RouterOutlet,
    MatToolbarModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  private auth = inject(AuthService);
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);
  private breakpointObserver = inject(BreakpointObserver);

  houseName = this.tokenStorage.getHouseName() ?? 'My Home';

  /**
   * Single responsive decision point: below tablet width the sidenav becomes an
   * overlay drawer (closed by default, toggled by the hamburger); at tablet+
   * it's a permanent side panel. Every template binding derives from this one
   * signal instead of scattering breakpoint checks across the layout.
   */
  isHandset = toSignal(
    this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.TabletPortrait]).pipe(
      map(result => result.matches),
      shareReplay({ bufferSize: 1, refCount: true })
    ),
    { initialValue: false }
  );

  closeIfHandset(sidenav: MatSidenav): void {
    if (this.isHandset()) {
      sidenav.close();
    }
  }

  logout(): void {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}
