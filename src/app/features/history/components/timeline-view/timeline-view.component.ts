import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DateGroupedHistory } from '../../../../core/models/door-event.model';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-timeline-view',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, StatusBadgeComponent],
  templateUrl: './timeline-view.component.html',
  styleUrl: './timeline-view.component.scss'
})
export class TimelineViewComponent {
  @Input() groups: DateGroupedHistory[] = [];
  @Input() loading = false;
}
