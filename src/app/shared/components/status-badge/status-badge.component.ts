import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoorStatus } from '../../../core/models/door-event.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [class.open]="status === 'OPEN'" [class.closed]="status === 'CLOSED'" [class.unknown]="status !== 'OPEN' && status !== 'CLOSED'">
      <span class="dot"></span>
      {{ status === 'OPEN' ? 'Open' : status === 'CLOSED' ? 'Closed' : 'Unknown' }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-4);
      border-radius: 999px;
      font-weight: 500;
      font-size: var(--font-size-base);
      line-height: 1;
      white-space: nowrap;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex: 0 0 auto;
    }
    .open { background: #fdecea; color: var(--color-open); }
    .open .dot { background: var(--color-open); box-shadow: 0 0 0 4px rgba(229, 57, 53, 0.15); }
    .closed { background: #e8f5e9; color: var(--color-closed); }
    .closed .dot { background: var(--color-closed); box-shadow: 0 0 0 4px rgba(67, 160, 71, 0.15); }
    .unknown { background: #eceff1; color: #546e7a; }
    .unknown .dot { background: #90a4ae; }
  `]
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: DoorStatus;
}
