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
    expect(component.form.controls.visitPlace.value).toBe('natepute');
    expect(new Date(`${component.form.controls.preferredDate.value}T00:00:00`).getDay()).not.toBe(6);
  });

  it('limits Wadki/Pune to last Saturdays and disables Saturdays for Natepute', () => {
    component.form.controls.visitPlace.setValue('wadki');
    component.onVisitPlaceChange();
    const wadkiDate = new Date(`${component.form.controls.preferredDate.value}T00:00:00`);
    const daysInWadkiMonth = new Date(wadkiDate.getFullYear(), wadkiDate.getMonth() + 1, 0).getDate();

    expect(wadkiDate.getDay()).toBe(6);
    expect(wadkiDate.getDate() + 7).toBeGreaterThan(daysInWadkiMonth);
    expect(component.calendarDays.filter((day) => day && !day.disabled).every((day) => day?.date.getDay() === 6)).toBeTrue();

    component.form.controls.visitPlace.setValue('natepute');
    component.onVisitPlaceChange();
    expect(new Date(`${component.form.controls.preferredDate.value}T00:00:00`).getDay()).not.toBe(6);
    expect(component.calendarDays.filter((day) => day?.date.getDay() === 6).every((day) => day?.disabled)).toBeTrue();
  });

  it('requires a case paper number only for returning Natepute patients', () => {
    component.form.controls.firstVisit.setValue('no');
    component.onFirstVisitChange();
    expect(component.form.controls.casePaperNumber.enabled).toBeTrue();
    expect(component.form.controls.casePaperNumber.hasError('required')).toBeTrue();

    component.form.controls.casePaperNumber.setValue('CASE-123');
    expect(component.form.controls.casePaperNumber.valid).toBeTrue();

    component.form.controls.visitPlace.setValue('wadki');
    component.onVisitPlaceChange();
    expect(component.form.controls.casePaperNumber.disabled).toBeTrue();
    expect(component.form.controls.casePaperNumber.value).toBe('');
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
    component.form.controls.visitPlace.setValue('wadki');
    component.onVisitPlaceChange();
    const preferredDate = component.form.controls.preferredDate.value;
    component.form.setValue({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      visitPlace: 'wadki',
      firstVisit: 'yes',
      casePaperNumber: '',
      preferredDate,
      timeSlot: 'Morning',
      visitType: 'online',
      healthConcern: 'Seasonal allergies'
    });

    component.submit();

    expect(appointmentService.submitRequest).toHaveBeenCalledWith({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      visitPlace: 'wadki',
      firstVisit: 'yes',
      casePaperNumber: '',
      preferredDate,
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
    const preferredDate = component.form.controls.preferredDate.value;
    component.form.setValue({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      visitPlace: 'natepute',
      firstVisit: 'yes',
      casePaperNumber: '',
      preferredDate,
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
