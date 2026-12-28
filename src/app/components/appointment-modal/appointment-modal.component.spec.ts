import { SimpleChange } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { AppointmentService } from '../../services/appointment.service';
import { AppointmentModalComponent } from './appointment-modal.component';

describe('AppointmentModalComponent', () => {
  let fixture: ComponentFixture<AppointmentModalComponent>;
  let component: AppointmentModalComponent;
  let appointmentService: jasmine.SpyObj<AppointmentService>;

  beforeEach(() => {
    appointmentService = jasmine.createSpyObj<AppointmentService>('AppointmentService', ['submitRequest']);
    appointmentService.submitRequest.and.returnValue(of({
      requestId: 'AR-test',
      status: 'demo-only'
    }));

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

  it('submits a valid request and reports an awaiting-confirmation receipt', () => {
    component.form.setValue({
      patientName: 'Asha Patil',
      phoneNumber: '+91 98221 09372',
      preferredDate: component.minimumDate,
      timeSlot: 'Morning',
      visitType: 'clinic',
      healthConcern: ''
    });

    component.submit();

    expect(appointmentService.submitRequest).toHaveBeenCalled();
    expect(component.requestId).toBe('AR-test');
    expect(component.isSubmitting).toBeFalse();
  });

  it('emits close so the parent can reset open state', () => {
    const closed = jasmine.createSpy('closed');
    component.closed.subscribe(closed);

    component.close();

    expect(closed).toHaveBeenCalled();
  });
});
