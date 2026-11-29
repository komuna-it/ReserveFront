import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import { GoogleCalendarApi } from './googleCalendarApi';

@Component({
  selector: 'app-google-calendar',
  standalone: true,
  imports: [TranslocoPipe],
  templateUrl: './google-calendar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoogleCalendar implements OnInit {
  private googleCalendarApi = inject(GoogleCalendarApi);

  connected = signal(false);
  loading = signal(true);
  connecting = signal(false);
  disconnecting = signal(false);
  error = signal<string | null>(null);
  showDisconnectConfirmation = signal(false);

  ngOnInit(): void {
    this.loadStatus();
  }

  loadStatus(): void {
    this.loading.set(true);
    this.error.set(null);

    this.googleCalendarApi
      .getStatus()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => this.connected.set(response.connected),
        error: () => this.error.set('GOOGLE_CALENDAR.ERROR_LOAD_STATUS'),
      });
  }

  connect(): void {
    this.connecting.set(true);
    this.error.set(null);

    this.googleCalendarApi
      .getConnectUrl()
      .pipe(finalize(() => this.connecting.set(false)))
      .subscribe({
        next: (response) => {
          window.location.href = response.url;
        },
        error: () => {
          this.error.set('GOOGLE_CALENDAR.ERROR_CONNECT');
        },
      });
  }

  confirmDisconnect(): void {
    this.showDisconnectConfirmation.set(true);
  }

  cancelDisconnect(): void {
    this.showDisconnectConfirmation.set(false);
  }

  disconnect(): void {
    this.disconnecting.set(true);
    this.error.set(null);

    this.googleCalendarApi
      .disconnect()
      .pipe(finalize(() => this.disconnecting.set(false)))
      .subscribe({
        next: () => {
          this.connected.set(false);
          this.showDisconnectConfirmation.set(false);
        },
        error: () => {
          this.error.set('GOOGLE_CALENDAR.ERROR_DISCONNECT');
        },
      });
  }
}
