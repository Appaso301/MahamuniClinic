import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientVideosComponent } from './patient-videos.component';

describe('PatientVideosComponent', () => {
  let fixture: ComponentFixture<PatientVideosComponent>;
  let component: PatientVideosComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [PatientVideosComponent] });
    fixture = TestBed.createComponent(PatientVideosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('cycles through video placeholders', () => {
    component.next();
    expect(component.currentVideoIndex).toBe(1);

    component.goTo(2);
    component.next();
    expect(component.currentVideoIndex).toBe(0);

    component.previous();
    expect(component.currentVideoIndex).toBe(2);
  });

  it('renders a placeholder and creates embeds only for valid YouTube IDs', () => {
    expect(component.embedUrl).toBeTruthy();

    component.next();
    fixture.detectChanges();
    expect(component.embedUrl).toBeNull();
    expect(fixture.nativeElement.querySelector('.video-placeholder')).toBeTruthy();

    component.videos[1].youtubeId = 'dQw4w9WgXcQ';
    expect(component.embedUrl).toBeTruthy();

    component.videos[1].youtubeId = 'invalid';
    expect(component.embedUrl).toBeNull();
  });
});
