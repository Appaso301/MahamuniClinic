import { Component } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_E164 } from '../../models/clinic-info';

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss']
})
export class TopBarComponent {
  readonly phoneNumber = CLINIC_PHONE_E164;
  readonly displayPhone = CLINIC_PHONE_DISPLAY;
}
