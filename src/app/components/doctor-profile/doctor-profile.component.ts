import { Component, EventEmitter, Output } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-doctor-profile',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './doctor-profile.component.html',
  styleUrls: ['./doctor-profile.component.scss']
})
export class DoctorProfileComponent {
  @Output() schedule = new EventEmitter<void>();
}
