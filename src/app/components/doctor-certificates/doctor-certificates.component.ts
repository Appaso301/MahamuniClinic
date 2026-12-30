import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

import { TranslatePipe } from '../../pipes/translate.pipe';

interface DoctorCertificate {
  image: string;
  label: string;
}

@Component({
  selector: 'app-doctor-certificates',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './doctor-certificates.component.html',
  styleUrls: ['./doctor-certificates.component.scss']
})
export class DoctorCertificatesComponent {
  readonly certificates: DoctorCertificate[] = [
    { image: 'assets/images/certificte1.jpeg', label: 'Doctor certificate 1' },
    { image: 'assets/images/certificte2.jpeg', label: 'Doctor certificate 2' },
    { image: 'assets/images/certificte3.jpeg', label: 'Doctor certificate 3' },
    { image: 'assets/images/certificte4.jpeg', label: 'Doctor certificate 4' }
  ];
  selectedCertificate: DoctorCertificate | null = null;

  openCertificate(certificate: DoctorCertificate): void {
    this.selectedCertificate = certificate;
  }

  closeCertificate(): void {
    this.selectedCertificate = null;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeCertificate();
  }
}
