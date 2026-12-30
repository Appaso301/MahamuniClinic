import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-doctor-certificates',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './doctor-certificates.component.html',
  styleUrls: ['./doctor-certificates.component.scss']
})
export class DoctorCertificatesComponent {
  readonly certificates = [
    { image: 'assets/images/certificte1.jpeg', label: 'Doctor certificate 1' },
    { image: 'assets/images/certificte2.jpeg', label: 'Doctor certificate 2' },
    { image: 'assets/images/certificte3.jpeg', label: 'Doctor certificate 3' },
    { image: 'assets/images/certificte4.jpeg', label: 'Doctor certificate 4' }
  ];
}
