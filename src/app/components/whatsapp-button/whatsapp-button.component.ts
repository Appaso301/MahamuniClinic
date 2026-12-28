import { Component } from '@angular/core';
import { CLINIC_WHATSAPP_URL } from '../../models/clinic-info';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './whatsapp-button.component.html',
  styleUrls: ['./whatsapp-button.component.scss']
})
export class WhatsappButtonComponent {
  readonly chatUrl = CLINIC_WHATSAPP_URL;
}
