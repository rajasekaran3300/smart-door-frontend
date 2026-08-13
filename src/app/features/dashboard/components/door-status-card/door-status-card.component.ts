import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { DoorStatusResponse } from '../../../../core/models/door-event.model';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-door-status-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, StatusBadgeComponent],
  templateUrl: './door-status-card.component.html',
  styleUrl: './door-status-card.component.scss'
})
export class DoorStatusCardComponent {
  @Input() status: DoorStatusResponse | null = null;
}
