import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private tokenStorage = inject(TokenStorageService);
  private baseUrl = `${environment.apiBaseUrl}/auth`;

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, request).pipe(
      tap(res => this.persistSession(res))
    );
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request).pipe(
      tap(res => this.persistSession(res))
    );
  }

  refresh(): Observable<AuthResponse> {
    const refreshToken = this.tokenStorage.getRefreshToken();
    return this.http.post<AuthResponse>(`${this.baseUrl}/refresh`, { refreshToken }).pipe(
      tap(res => this.persistSession(res))
    );
  }

 logout(): Observable<void> {
  const refreshToken = this.tokenStorage.getRefreshToken();

  return this.http.post<void>(
    `${this.baseUrl}/logout`,
    { refreshToken }
  ).pipe(
    tap(() => this.tokenStorage.clear())
  );
}
  isLoggedIn(): boolean {
    return this.tokenStorage.isLoggedIn();
  }

  private persistSession(res: AuthResponse): void {
    this.tokenStorage.saveTokens(res.accessToken, res.refreshToken);
    this.tokenStorage.saveProfile(res.username, res.houseName);
  }
}
