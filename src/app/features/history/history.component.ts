import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DoorService } from '../../core/services/door.service';
import { DateGroupedHistory, DoorHistoryEntry, HistoryFilter } from '../../core/models/door-event.model';
import { TimelineViewComponent } from './components/timeline-view/timeline-view.component';
import { DateRangeFilterComponent, DateRange } from './components/date-range-filter/date-range-filter.component';

function toIsoDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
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
      from.setDate(from.getDate() - 1);
      to.setDate(to.getDate() - 1);
    } else if (filter === 'thisWeek') {
      const day = today.getDay();
      from.setDate(today.getDate() - day);
    }

    this.fetchAndGroup(from, to);
  }

  applyCustomRange(range: DateRange): void {
    this.fetchAndGroup(range.from, range.to);
  }

  private fetchAndGroup(from: Date, to: Date): void {
    this.loading = true;
    this.doorService.getHistory(toIsoDate(from), toIsoDate(to)).subscribe(entries => {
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
