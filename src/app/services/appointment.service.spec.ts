import { AppointmentService } from './appointment.service';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

describe('AppointmentService', () => {
  let originalConfig: typeof environment.emailjs;

  beforeEach(() => {
    originalConfig = { ...environment.emailjs };
    environment.emailjs.serviceId = 'service-test';
    environment.emailjs.templateId = 'template-test';
    environment.emailjs.publicKey = 'public-test';
  });

  afterEach(() => {
    Object.assign(environment.emailjs, originalConfig);
  });

  it('sends all appointment fields using the configured EmailJS template', async () => {
    const sendSpy = spyOn(emailjs, 'send').and.returnValue(Promise.resolve(new EmailJSResponseStatus(200, 'OK')));
    const service = new AppointmentService();
    await firstValueFrom(service.submitRequest({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      visitPlace: 'wadki',
      firstVisit: 'yes',
      casePaperNumber: '',
      preferredDate: '2026-12-31',
      timeSlot: 'Morning',
      visitType: 'online',
      healthConcern: 'Seasonal allergies'
    }));

    expect(sendSpy).toHaveBeenCalledWith(
      'service-test',
      'template-test',
      {
        patient_name: 'Asha Patil',
        patient_phone: '+91 98221 09372',
        phone_number: '+91 98221 09372',
        visit_place_label: 'Visit Place',
        visit_place: 'Vighnaharta Hospital Wadki, Pune',
        first_visit: 'Yes',
        casepaper_number: 'Not applicable (first visit or Vighnaharta Hospital Wadki, Pune)',
        preferred_date: '2026-12-31',
        time_slot: 'Morning',
        preferred_time: 'Morning (9:30 AM – 1:30 PM)',
        visit_type: 'Online Video Consultation',
        health_concern: 'Seasonal allergies'
      },
      { publicKey: 'public-test' }
    );
  });
});
