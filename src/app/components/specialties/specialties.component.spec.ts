import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialtiesComponent } from './specialties.component';

describe('SpecialtiesComponent', () => {
  let fixture: ComponentFixture<SpecialtiesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [SpecialtiesComponent] });
    fixture = TestBed.createComponent(SpecialtiesComponent);
    fixture.detectChanges();
  });

  it('renders each consultation area and the medical-care disclaimer', () => {
    expect(fixture.nativeElement.querySelectorAll('.specialty-card').length).toBe(8);
    expect(fixture.nativeElement.querySelector('.specialty-safety-note').textContent)
      .toContain('Homeopathy is not a substitute for evidence-based medical care.');
  });
});
