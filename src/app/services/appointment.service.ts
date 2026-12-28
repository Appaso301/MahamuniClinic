import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { AppointmentRequest, AppointmentRequestReceipt } from '../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  submitRequest(request: AppointmentRequest): Observable<AppointmentRequestReceipt> {
    // Frontend-only placeholder; replace this observable with the clinic API when available.
    void request;
    return of<AppointmentRequestReceipt>({
      requestId: `AR-${Date.now()}`,
      status: 'demo-only'
    }).pipe(delay(350));
  }
}
