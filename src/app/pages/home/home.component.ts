import { Component } from '@angular/core';

import { AboutDoctorComponent } from '../../components/about-doctor/about-doctor.component';
import { DoctorCertificatesComponent } from '../../components/doctor-certificates/doctor-certificates.component';
import { AppointmentModalComponent } from '../../components/appointment-modal/appointment-modal.component';
import { CtaBannerComponent } from '../../components/cta-banner/cta-banner.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { HeaderComponent } from '../../components/header/header.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { TreatmentGalleryComponent } from '../../components/treatment-gallery/treatment-gallery.component';
import { PatientVideosComponent } from '../../components/patient-videos/patient-videos.component';
import { SpecialtiesComponent } from '../../components/specialties/specialties.component';
import { TopBarComponent } from '../../components/top-bar/top-bar.component';
import { TreatmentsComponent } from '../../components/treatments/treatments.component';
import { WhatsappButtonComponent } from '../../components/whatsapp-button/whatsapp-button.component';
import { VisitType } from '../../models/appointment.model';
import { CLINIC_PHONE_E164 } from '../../models/clinic-info';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    AboutDoctorComponent,
    AppointmentModalComponent,
    CtaBannerComponent,
    DoctorCertificatesComponent,
    FooterComponent,
    HeaderComponent,
    HeroComponent,
    TestimonialsComponent,
    TopBarComponent,
    TreatmentGalleryComponent,
    PatientVideosComponent,
    SpecialtiesComponent,
    TreatmentsComponent,
    WhatsappButtonComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  isAppointmentOpen = false;
  selectedVisitType: VisitType = 'clinic';
  readonly clinicPhone = CLINIC_PHONE_E164;

  openAppointment(visitType: VisitType = 'clinic'): void {
    this.selectedVisitType = visitType;
    this.isAppointmentOpen = true;
  }
}
