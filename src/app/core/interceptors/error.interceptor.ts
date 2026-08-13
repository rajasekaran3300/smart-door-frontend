import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const tokenStorage = inject(TokenStorageService);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError(err => {

      if (err.status !== 401 && err.status !== 403) {
        return throwError(() => err);
      }

      const refreshToken = tokenStorage.getRefreshToken();

      if (!refreshToken) {
        tokenStorage.clear();
        router.navigate(['/login']);
        return throwError(() => err);
      }

      return authService.refresh().pipe(
        switchMap(() => {

          const newAccessToken = tokenStorage.getAccessToken();

          if (!newAccessToken) {
            tokenStorage.clear();
            router.navigate(['/login']);
            return throwError(() => err);
          }

          const retryRequest = req.clone({
            setHeaders: {
              Authorization: `Bearer ${newAccessToken}`
            }
          });

          return next(retryRequest);
        }),

        catchError(refreshError => {
          tokenStorage.clear();
          router.navigate(['/login']);

          return throwError(() => refreshError);
        })
      );
    })
  );
};