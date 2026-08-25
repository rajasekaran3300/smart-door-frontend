import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DoorService } from '../../core/services/door.service';
import { DateGroupedHistory, DoorHistoryEntry, HistoryFilter } from '../../core/models/door-event.model';
import { TimelineViewComponent } from './components/timeline-view/timeline-view.component';
import { DateRangeFilterComponent, DateRange } from './components/date-range-filter/date-range-filter.component';

function toIstDateParts(date: Date): { year: number; month: number; day: number } {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });

  const parts = formatter.formatToParts(date);
  const year = Number(parts.find(part => part.type === 'year')?.value ?? date.getFullYear());
  const month = Number(parts.find(part => part.type === 'month')?.value ?? date.getMonth() + 1);
  const day = Number(parts.find(part => part.type === 'day')?.value ?? date.getDate());

  return { year, month, day };
}

function formatIstDate(date: Date): string {
  const { year, month, day } = toIstDateParts(date);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function addDaysFromIst(date: Date, days: number): Date {
  const { year, month, day } = toIstDateParts(date);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  utcDate.setUTCDate(utcDate.getUTCDate() + days);
  return utcDate;
}

function toIstDateString(value: Date): string {
  return formatIstDate(value);
}

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, TimelineViewComponent, DateRangeFilterComponent],
  providers: [DatePipe],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss'
})
export class HistoryComponent implements OnInit {
  private doorService = inject(DoorService);
  private datePipe = inject(DatePipe);

  groupedHistory: DateGroupedHistory[] = [];
  loading = true;

  ngOnInit(): void {
    this.applyPresetFilter('today');
  }

  applyPresetFilter(filter: HistoryFilter): void {
    const today = new Date();
    let from = new Date(today);
    let to = new Date(today);

    if (filter === 'yesterday') {
      from = addDaysFromIst(today, -1);
      to = addDaysFromIst(today, -1);
    } else if (filter === 'thisWeek') {
      const dayIndex = new Date(today.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay();
      from = addDaysFromIst(today, -dayIndex);
      to = new Date(today);
    }

    this.fetchAndGroup(toIstDateString(from), toIstDateString(to));
  }

  applyCustomRange(range: DateRange): void {
    this.fetchAndGroup(toIstDateString(range.from), toIstDateString(range.to));
  }

  private fetchAndGroup(from: string, to: string): void {
    this.loading = true;
    this.doorService.getHistory(from, to).subscribe(entries => {
      this.groupedHistory = this.groupByDate(entries);
      this.loading = false;
    });
  }

  private groupByDate(entries: DoorHistoryEntry[]): DateGroupedHistory[] {
    const map = new Map<string, DoorHistoryEntry[]>();

    for (const entry of entries) {
      const label =
  this.datePipe.transform(
    entry.eventTime,
    'd MMMM y',
    'Asia/Kolkata'
  ) ?? '';
      if (!map.has(label)) map.set(label, []);
      map.get(label)!.push(entry);
    }

    return Array.from(map.entries()).map(([dateLabel, entries]) => ({ dateLabel, entries }));
  }
}
