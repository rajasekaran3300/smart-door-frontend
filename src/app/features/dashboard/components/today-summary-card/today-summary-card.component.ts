import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-today-summary-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './today-summary-card.component.html',
  styleUrl: './today-summary-card.component.scss'
})
export class TodaySummaryCardComponent {
  @Input() openCount = 0;
  @Input() closeCount = 0;
}
