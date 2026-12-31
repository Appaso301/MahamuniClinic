import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { EmailJSResponseStatus } from '@emailjs/browser';
import { finalize, take } from 'rxjs';

import { AppointmentRequest, VisitType } from '../../models/appointment.model';
import { CLINIC_PHONE_E164 } from '../../models/clinic-info';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { AppointmentService } from '../../services/appointment.service';

const indianMobileValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const digits = String(control.value ?? '').replace(/\D/g, '');
  const mobile = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(mobile) ? null : { indianMobile: true };
};

const notPastDateValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  const selected = new Date(`${control.value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Number.isNaN(selected.getTime()) || selected < today ? { pastDate: true } : null;
};

@Component({
  selector: 'app-appointment-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
  templateUrl: './appointment-modal.component.html',
  styleUrls: ['./appointment-modal.component.scss']
})
export class AppointmentModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() visitType: VisitType = 'clinic';
  @Input() phoneNumber = CLINIC_PHONE_E164;
  @Output() closed = new EventEmitter<void>();
  isSubmitting = false;
  requestSent = false;
  submitError = '';
  readonly form = this.formBuilder.nonNullable.group({
    patientName: ['', [Validators.required, Validators.maxLength(90)]],
    phoneNumber: ['', [Validators.required, indianMobileValidator]],
    preferredDate: [this.today(), [Validators.required, notPastDateValidator]],
    timeSlot: ['', Validators.required],
    visitType: ['clinic' as VisitType, Validators.required],
    healthConcern: ['', Validators.maxLength(500)]
  });

  constructor(private readonly formBuilder: FormBuilder, private readonly appointments: AppointmentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue === true) {
      this.isSubmitting = false;
      this.requestSent = false;
      this.submitError = '';
      this.form.reset({
        patientName: '',
        phoneNumber: '',
        preferredDate: this.today(),
        timeSlot: '',
        visitType: this.visitType,
        healthConcern: ''
      });
    }
  }

  get minimumDate(): string {
    return this.today();
  }

  close(): void {
    this.closed.emit();
  }

  submit(): void {
    this.submitError = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (!this.appointments.isConfigured) {
      this.submitError = 'Appointment email is not configured yet. Please call the clinic to submit your request.';
      return;
    }
    if (this.isSubmitting) return;

    const request: AppointmentRequest = this.form.getRawValue();
    this.isSubmitting = true;
    this.appointments.submitRequest(request).pipe(
      take(1),
      finalize(() => this.isSubmitting = false)
    ).subscribe({
      next: () => this.requestSent = true,
      error: (error: unknown) => {
        this.submitError = error instanceof EmailJSResponseStatus
          ? `EmailJS error ${error.status}: ${error.text}`
          : 'We could not send your request just now. Please try again or call the clinic.';
      }
    });
  }

  private today(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
