import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { from, map, Observable, throwError } from 'rxjs';

import { AppointmentRequest } from '../models/appointment.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  get isConfigured(): boolean {
    const { serviceId, templateId, publicKey } = environment.emailjs;
    return Boolean(serviceId && templateId && publicKey);
  }

  submitRequest(request: AppointmentRequest): Observable<void> {
    const { serviceId, templateId, publicKey } = environment.emailjs;
    if (!serviceId || !templateId || !publicKey) {
      return throwError(() => new Error('EmailJS appointment settings are incomplete.'));
    }

    const timeSlot = request.timeSlot === 'Morning'
      ? 'Morning (9:30 AM – 1:30 PM)'
      : 'Evening (5:00 PM – 8:30 PM)';
    const visitType = request.visitType === 'online'
      ? 'Online Video Consultation'
      : 'In-Clinic Consultation';
    const visitPlace = request.visitPlace === 'wadki' ? 'Vighnaharta Hospital Wadki, Pune' : 'Natepute';
    const firstVisit = request.visitPlace === 'natepute' && request.firstVisit === 'no' ? 'No' : 'Yes';
    return from(emailjs.send(serviceId, templateId, {
      patient_name: request.patientName,
      patient_phone: request.phoneNumber,
      phone_number: request.phoneNumber,
      visit_place_label: 'Visit Place',
      visit_place: visitPlace,
      first_visit: firstVisit,
      casepaper_number: request.casePaperNumber || 'Not applicable (first visit or Vighnaharta Hospital Wadki, Pune)',
      preferred_date: request.preferredDate,
      time_slot: request.timeSlot,
      preferred_time: timeSlot,
      visit_type: visitType,
      health_concern: request.healthConcern || 'Not provided'
    }, { publicKey })).pipe(map((): void => undefined));
  }
}
