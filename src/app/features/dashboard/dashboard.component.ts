import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, startWith, switchMap } from 'rxjs';
import { DoorService } from '../../core/services/door.service';
import { DoorHistoryEntry, DoorStatusResponse } from '../../core/models/door-event.model';
import { DoorStatusCardComponent } from './components/door-status-card/door-status-card.component';
import { TodaySummaryCardComponent } from './components/today-summary-card/today-summary-card.component';
import { RecentEventsCardComponent } from './components/recent-events-card/recent-events-card.component';

const POLL_INTERVAL_MS = 5000; // Simple polling for near-live status; swap for WebSocket/SSE later

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DoorStatusCardComponent, TodaySummaryCardComponent, RecentEventsCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private doorService = inject(DoorService);

  status: DoorStatusResponse | null = null;
  recentEvents: DoorHistoryEntry[] = [];

  ngOnInit(): void {
    interval(POLL_INTERVAL_MS).pipe(
      startWith(0),
      switchMap(() => this.doorService.getCurrentStatus())
    ).subscribe(status => this.status = status);

    this.doorService.getTodayHistory().subscribe(events => {
      this.recentEvents = events.slice(0, 8);
    });
  }
}
