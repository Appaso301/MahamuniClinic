import { Component, EventEmitter, Output } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { DoctorProfileComponent } from '../doctor-profile/doctor-profile.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [DoctorProfileComponent, TranslatePipe],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  @Output() bookAppointment = new EventEmitter<void>();
  @Output() onlineConsultation = new EventEmitter<void>();
}
