import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DoorHistoryEntry, DoorStatusResponse } from '../models/door-event.model';

@Injectable({ providedIn: 'root' })
export class DoorService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/door`;

  getCurrentStatus(): Observable<DoorStatusResponse> {
    return this.http.get<DoorStatusResponse>(`${this.baseUrl}/status`);
  }

  getTodayHistory(): Observable<DoorHistoryEntry[]> {
    return this.http.get<DoorHistoryEntry[]>(`${this.baseUrl}/history/today`);
  }

  getHistory(from: string, to: string): Observable<DoorHistoryEntry[]> {
    const params = new HttpParams().set('from', from).set('to', to);
    return this.http.get<DoorHistoryEntry[]>(`${this.baseUrl}/history`, { params });
  }
}
