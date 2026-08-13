export type DoorStatus = 'OPEN' | 'CLOSED' | 'UNKNOWN';

export interface DoorStatusResponse {
  houseName: string;
  currentStatus: DoorStatus;
  lastOpenedAt: string | null;
  lastClosedAt: string | null;
  todayOpenCount: number;
  todayCloseCount: number;
}

export interface DoorHistoryEntry {
  id: number;
  status: DoorStatus;
  eventTime: string;
}

export interface DateGroupedHistory {
  dateLabel: string;
  entries: DoorHistoryEntry[];
}

export type HistoryFilter = 'today' | 'yesterday' | 'thisWeek' | 'custom';
