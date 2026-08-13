import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NotificationService } from '../../core/services/notification.service';
import { NotificationItem } from '../../core/models/notification.model';

@Component({
  selector: 'app-notification-panel',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './notification-panel.component.html',
  styleUrl: './notification-panel.component.scss'
})
export class NotificationPanelComponent implements OnInit {
  private notificationService = inject(NotificationService);

  notifications: NotificationItem[] = [];
  loading = true;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.notificationService.getUnread().subscribe(items => {
      this.notifications = items;
      this.loading = false;
    });
  }

  dismiss(item: NotificationItem): void {
    // Optimistic removal — keeps the UI snappy; reload() below re-syncs with the server either way.
    this.notifications = this.notifications.filter(n => n.id !== item.id);
    this.notificationService.markAsRead(item.id).subscribe({
      error: () => this.load() // roll back to server state if the request failed
    });
  }
}
