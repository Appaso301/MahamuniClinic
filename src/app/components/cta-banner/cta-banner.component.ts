import { Component, EventEmitter, Output } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './cta-banner.component.html',
  styleUrls: ['./cta-banner.component.scss']
})
export class CtaBannerComponent {
  @Output() bookAppointment = new EventEmitter<void>();
}
