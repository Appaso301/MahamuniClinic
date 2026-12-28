import { Component, EventEmitter, Output } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_E164 } from '../../models/clinic-info';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  @Output() bookAppointment = new EventEmitter<void>();
  readonly phoneNumber = CLINIC_PHONE_E164;
  readonly displayPhone = CLINIC_PHONE_DISPLAY;
  readonly year = new Date().getFullYear();
}
