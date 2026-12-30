import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorCertificatesComponent } from './doctor-certificates.component';

describe('DoctorCertificatesComponent', () => {
  let fixture: ComponentFixture<DoctorCertificatesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [DoctorCertificatesComponent] });
    fixture = TestBed.createComponent(DoctorCertificatesComponent);
    fixture.detectChanges();
  });

  it('opens a certificate and closes it with the close button', () => {
    const certificateButton = fixture.nativeElement.querySelector('.certificate-card') as HTMLButtonElement;
    certificateButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.certificate-viewer')).not.toBeNull();
    const closeButton = fixture.nativeElement.querySelector('.certificate-close') as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.certificate-viewer')).toBeNull();
  });
});
