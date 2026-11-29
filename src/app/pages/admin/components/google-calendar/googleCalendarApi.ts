import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { GoogleCalendarStatus } from './googleCalendarStatus';

export interface GoogleConnectResponse {
  url: string;
}

@Injectable({ providedIn: 'root' })
export class GoogleCalendarApi {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getStatus(): Observable<GoogleCalendarStatus> {
    return this.http.get<GoogleCalendarStatus>(`${this.apiUrl}/google/status`);
  }

  getConnectUrl(): Observable<GoogleConnectResponse> {
    return this.http.get<GoogleConnectResponse>(`${this.apiUrl}/google/connect`);
  }

  disconnect(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/google/disconnect`, {});
  }
}
