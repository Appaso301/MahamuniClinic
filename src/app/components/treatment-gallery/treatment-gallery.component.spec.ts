import { fakeAsync, ComponentFixture, TestBed, tick } from '@angular/core/testing';

import { TreatmentGalleryComponent } from './treatment-gallery.component';

describe('TreatmentGalleryComponent', () => {
  let fixture: ComponentFixture<TreatmentGalleryComponent>;
  let component: TreatmentGalleryComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TreatmentGalleryComponent] });
    fixture = TestBed.createComponent(TreatmentGalleryComponent);
    component = fixture.componentInstance;
  });

  it('moves between photo sets and wraps around the slider', () => {
    component.slides.push(
      { beforeImage: 'before-2.png', afterImage: 'after-2.png' },
      { beforeImage: 'before-3.png', afterImage: 'after-3.png' }
    );

    component.next();
    expect(component.currentSlide).toBe(1);

    component.goTo(2);
    component.next();
    expect(component.currentSlide).toBe(0);

    component.previous();
    expect(component.currentSlide).toBe(2);
  });

  it('shows the before and after photos together on each slide', () => {
    fixture.detectChanges();
    const images = fixture.nativeElement.querySelectorAll('.photo-frame img');

    expect(images.length).toBe(2);
    expect(images[0].getAttribute('src')).toBe('assets/images/before.png');
    expect(images[1].getAttribute('src')).toBe('assets/images/after.png');
  });

  it('advances every ten seconds and pauses until resumed', fakeAsync(() => {
    component.slides.push(
      { beforeImage: 'before-2.png', afterImage: 'after-2.png' },
      { beforeImage: 'before-3.png', afterImage: 'after-3.png' }
    );
    fixture.detectChanges();
    tick(4_000);
    expect(component.secondsUntilNext).toBe(6);
    tick(6_000);
    expect(component.currentSlide).toBe(1);

    tick(3_000);
    expect(component.secondsUntilNext).toBe(7);
    component.toggleAutoPlay();
    tick(20_000);
    expect(component.currentSlide).toBe(1);
    expect(component.secondsUntilNext).toBe(7);

    component.toggleAutoPlay();
    tick(6_999);
    expect(component.currentSlide).toBe(1);
    tick(1);
    expect(component.currentSlide).toBe(2);
    fixture.destroy();
  }));
});
