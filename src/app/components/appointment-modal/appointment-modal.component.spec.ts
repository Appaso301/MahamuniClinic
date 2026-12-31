import { SimpleChange } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmailJSResponseStatus } from '@emailjs/browser';
import { of, throwError } from 'rxjs';

import { AppointmentService } from '../../services/appointment.service';
import { AppointmentModalComponent } from './appointment-modal.component';

describe('AppointmentModalComponent', () => {
  let fixture: ComponentFixture<AppointmentModalComponent>;
  let component: AppointmentModalComponent;
  let appointmentService: jasmine.SpyObj<AppointmentService>;

  beforeEach(() => {
    appointmentService = jasmine.createSpyObj<AppointmentService>('AppointmentService', ['submitRequest'], {
      isConfigured: true
    });
    appointmentService.submitRequest.and.returnValue(of(undefined));

    TestBed.configureTestingModule({
      imports: [AppointmentModalComponent],
      providers: [{ provide: AppointmentService, useValue: appointmentService }]
    });
    fixture = TestBed.createComponent(AppointmentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('starts with required fields invalid and resets with today and the requested visit type', () => {
    component.visitType = 'online';
    component.isOpen = true;
    component.ngOnChanges({ isOpen: new SimpleChange(false, true, false) });

    expect(component.form.invalid).toBeTrue();
    expect(component.form.controls.visitType.value).toBe('online');
    expect(component.form.controls.preferredDate.value).toBe(component.minimumDate);
  });

  it('rejects invalid Indian mobile numbers and past dates', () => {
    component.form.controls.phoneNumber.setValue('1234567890');
    component.form.controls.preferredDate.setValue('2000-01-01');

    expect(component.form.controls.phoneNumber.hasError('indianMobile')).toBeTrue();
    expect(component.form.controls.preferredDate.hasError('pastDate')).toBeTrue();
  });

  it('does not submit an invalid request', () => {
    component.submit();

    expect(appointmentService.submitRequest).not.toHaveBeenCalled();
  });

  it('sends valid appointment details through the configured email service', () => {
    component.form.setValue({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      preferredDate: component.minimumDate,
      timeSlot: 'Morning',
      visitType: 'online',
      healthConcern: 'Seasonal allergies'
    });

    component.submit();

    expect(appointmentService.submitRequest).toHaveBeenCalledWith({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      preferredDate: component.minimumDate,
      timeSlot: 'Morning',
      visitType: 'online',
      healthConcern: 'Seasonal allergies'
    });
    expect(component.requestSent).toBeTrue();
  });

  it('shows EmailJS response details when sending is rejected', () => {
    appointmentService.submitRequest.and.returnValue(
      throwError(() => new EmailJSResponseStatus(412, 'Email service precondition failed'))
    );
    component.form.setValue({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      preferredDate: component.minimumDate,
      timeSlot: 'Morning',
      visitType: 'clinic',
      healthConcern: ''
    });

    component.submit();

    expect(component.submitError).toBe('EmailJS error 412: Email service precondition failed');
  });

  it('emits close so the parent can reset open state', () => {
    const closed = jasmine.createSpy('closed');
    component.closed.subscribe(closed);

    component.close();

    expect(closed).toHaveBeenCalled();
  });
});
