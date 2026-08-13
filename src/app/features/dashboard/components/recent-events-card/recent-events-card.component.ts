import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { DoorHistoryEntry } from '../../../../core/models/door-event.model';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-recent-events-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatListModule, StatusBadgeComponent],
  templateUrl: './recent-events-card.component.html',
  styleUrl: './recent-events-card.component.scss'
})
export class RecentEventsCardComponent {
  @Input() events: DoorHistoryEntry[] = [];
}
