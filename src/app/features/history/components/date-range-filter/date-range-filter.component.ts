import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { HistoryFilter } from '../../../../core/models/door-event.model';

export interface DateRange { from: Date; to: Date; }

@Component({
  selector: 'app-date-range-filter',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatButtonToggleModule,
    MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule
  ],
  templateUrl: './date-range-filter.component.html',
  styleUrl: './date-range-filter.component.scss'
})
export class DateRangeFilterComponent {
  @Output() filterChange = new EventEmitter<HistoryFilter>();
  @Output() customRangeChange = new EventEmitter<DateRange>();

  selected: HistoryFilter = 'today';
  customFrom: Date | null = null;
  customTo: Date | null = null;

  onFilterChange(value: HistoryFilter): void {
    this.selected = value;
    if (value !== 'custom') {
      this.filterChange.emit(value);
    }
  }

  emitCustomRange(): void {
    if (this.customFrom && this.customTo) {
      this.customRangeChange.emit({ from: this.customFrom, to: this.customTo });
    }
  }
}
