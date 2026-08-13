import { Injectable } from '@angular/core';

const ACCESS_TOKEN_KEY = 'sd_access_token';
const REFRESH_TOKEN_KEY = 'sd_refresh_token';
const HOUSE_NAME_KEY = 'sd_house_name';
const USERNAME_KEY = 'sd_username';

/**
 * Single place that touches browser storage for auth data.
 * Kept separate from AuthService so the storage mechanism (localStorage today,
 * could be httpOnly cookies later) can change without touching business logic.
 */
@Injectable({ providedIn: 'root' })
export class TokenStorageService {

  saveTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }

  saveProfile(username: string, houseName: string): void {
    localStorage.setItem(USERNAME_KEY, username);
    localStorage.setItem(HOUSE_NAME_KEY, houseName);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  getHouseName(): string | null {
    return localStorage.getItem(HOUSE_NAME_KEY);
  }

  getUsername(): string | null {
    return localStorage.getItem(USERNAME_KEY);
  }

  clear(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(HOUSE_NAME_KEY);
    localStorage.removeItem(USERNAME_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }
}
