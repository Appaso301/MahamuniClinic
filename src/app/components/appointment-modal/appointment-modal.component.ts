import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { EmailJSResponseStatus } from '@emailjs/browser';
import { finalize, take } from 'rxjs';

import { AppointmentRequest, FirstVisit, VisitPlace, VisitType } from '../../models/appointment.model';
import { CLINIC_PHONE_E164 } from '../../models/clinic-info';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { AppointmentService } from '../../services/appointment.service';
import { LanguageService } from '../../services/language.service';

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

interface CalendarDay {
  date: Date;
  value: string;
  disabled: boolean;
  selected: boolean;
}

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
  calendarOpen = false;
  calendarMonth = this.firstOfMonth(new Date());
  readonly form = this.formBuilder.nonNullable.group({
    patientName: ['', [Validators.required, Validators.maxLength(90)]],
    phoneNumber: ['', [Validators.required, indianMobileValidator]],
    visitPlace: ['natepute' as VisitPlace, Validators.required],
    firstVisit: ['yes' as FirstVisit, Validators.required],
    casePaperNumber: [{ value: '', disabled: true }, [Validators.maxLength(40)]],
    preferredDate: ['', [Validators.required, notPastDateValidator]],
    timeSlot: ['', Validators.required],
    visitType: ['clinic' as VisitType, Validators.required],
    healthConcern: ['', Validators.maxLength(500)]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly appointments: AppointmentService,
    readonly language: LanguageService
  ) {
    this.form.controls.preferredDate.addValidators((control) => this.visitDateValidator(control));
    this.form.controls.preferredDate.setValue(this.toDateValue(this.nextAvailableDate('natepute')));
    this.updateCasePaperState();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue === true) {
      this.isSubmitting = false;
      this.requestSent = false;
      this.submitError = '';
      this.calendarOpen = false;
      this.form.reset({
        patientName: '',
        phoneNumber: '',
        visitPlace: 'natepute',
        firstVisit: 'yes',
        casePaperNumber: '',
        preferredDate: this.toDateValue(this.nextAvailableDate('natepute')),
        timeSlot: '',
        visitType: this.visitType,
        healthConcern: ''
      });
      this.updateCasePaperState();
      this.calendarMonth = this.firstOfMonth(this.nextAvailableDate('natepute'));
    }
  }

  get minimumDate(): string {
    return this.today();
  }

  get monthLabel(): string {
    const language = this.languageCode;
    return new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric' }).format(this.calendarMonth);
  }

  get calendarDays(): (CalendarDay | null)[] {
    const year = this.calendarMonth.getFullYear();
    const month = this.calendarMonth.getMonth();
    const leadingBlanks = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const selectedDate = this.form.controls.preferredDate.value;
    const days: (CalendarDay | null)[] = Array.from({ length: leadingBlanks }, () => null);

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      const value = this.toDateValue(date);
      days.push({
        date,
        value,
        disabled: !this.isSelectableDate(date),
        selected: value === selectedDate
      });
    }

    while (days.length % 7 !== 0) days.push(null);
    return days;
  }

  get canGoToPreviousMonth(): boolean {
    const currentMonth = this.firstOfMonth(new Date());
    return this.calendarMonth > currentMonth;
  }

  get selectedDateLabel(): string {
    const value = this.form.controls.preferredDate.value;
    if (!value) return '';
    return new Intl.DateTimeFormat(this.languageCode, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(this.fromDateValue(value));
  }

  get weekdays(): string[] {
    const formatter = new Intl.DateTimeFormat(this.languageCode, { weekday: 'short' });
    return Array.from({ length: 7 }, (_, day) => formatter.format(new Date(2023, 0, day + 1)));
  }

  onVisitPlaceChange(): void {
    const place = this.form.controls.visitPlace.value;
    if (place !== 'natepute') {
      this.form.controls.firstVisit.setValue('yes');
    }
    this.updateCasePaperState();
    const nextDate = this.nextAvailableDate(place);
    this.form.controls.preferredDate.setValue(this.toDateValue(nextDate));
    this.form.controls.preferredDate.markAsTouched();
    this.form.controls.preferredDate.updateValueAndValidity();
    this.calendarMonth = this.firstOfMonth(nextDate);
    this.calendarOpen = false;
  }

  onFirstVisitChange(): void {
    this.updateCasePaperState();
  }

  toggleCalendar(): void {
    this.calendarOpen = !this.calendarOpen;
    if (this.calendarOpen) {
      const date = this.form.controls.preferredDate.value
        ? this.fromDateValue(this.form.controls.preferredDate.value)
        : this.nextAvailableDate(this.form.controls.visitPlace.value);
      this.calendarMonth = this.firstOfMonth(date);
    }
  }

  changeCalendarMonth(offset: number): void {
    const nextMonth = new Date(this.calendarMonth.getFullYear(), this.calendarMonth.getMonth() + offset, 1);
    const currentMonth = this.firstOfMonth(new Date());
    if (nextMonth >= currentMonth) this.calendarMonth = nextMonth;
  }

  selectCalendarDate(day: CalendarDay): void {
    if (day.disabled) return;
    this.form.controls.preferredDate.setValue(day.value);
    this.form.controls.preferredDate.markAsTouched();
    this.form.controls.preferredDate.updateValueAndValidity();
    this.calendarOpen = false;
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

  private get languageCode(): string {
    return this.language.currentLanguage === 'mr' ? 'mr-IN' : 'en-IN';
  }

  private visitDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value || !this.form) return null;
    const date = this.fromDateValue(String(control.value));
    return this.isSelectableDate(date) ? null : { unavailableVisitDate: true };
  }

  private isSelectableDate(date: Date): boolean {
    const today = this.fromDateValue(this.today());
    today.setHours(0, 0, 0, 0);
    if (date < today) return false;

    const place = this.form.controls.visitPlace.value;
    if (place === 'wadki') {
      return date.getDay() === 6 && this.isLastSaturday(date);
    }
    return date.getDay() !== 6;
  }

  private nextAvailableDate(place: VisitPlace): Date {
    const date = this.fromDateValue(this.today());
    for (let attempt = 0; attempt < 370; attempt += 1) {
      if (place === 'wadki'
        ? date.getDay() === 6 && this.isLastSaturday(date)
        : date.getDay() !== 6) {
        return date;
      }
      date.setDate(date.getDate() + 1);
    }
    throw new Error('Could not find an available appointment date within the next year.');
  }

  private isLastSaturday(date: Date): boolean {
    return date.getDay() === 6 && date.getDate() + 7 > new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  }

  private updateCasePaperState(): void {
    const casePaperNumber = this.form.controls.casePaperNumber;
    const needsCasePaperNumber = this.form.controls.visitPlace.value === 'natepute'
      && this.form.controls.firstVisit.value === 'no';

    if (needsCasePaperNumber) {
      casePaperNumber.enable({ emitEvent: false });
      casePaperNumber.setValidators([Validators.required, Validators.maxLength(40)]);
    } else {
      casePaperNumber.reset('', { emitEvent: false });
      casePaperNumber.clearValidators();
      casePaperNumber.disable({ emitEvent: false });
    }
    casePaperNumber.updateValueAndValidity({ emitEvent: false });
  }

  private firstOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  private toDateValue(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private fromDateValue(value: string): Date {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
  }
}
