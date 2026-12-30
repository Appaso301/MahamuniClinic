import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { EMPTY, BehaviorSubject, Subject, interval, switchMap, takeUntil } from 'rxjs';

import { TranslatePipe } from '../../pipes/translate.pipe';
import { LanguageService, SupportedLanguage } from '../../services/language.service';

interface TreatmentPhotoSlide {
  beforeImage: string;
  afterImage: string;
  treatmentName?: string;
  doctorNote?: Partial<Record<SupportedLanguage, string>>;
}

@Component({
  selector: 'app-treatment-gallery',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './treatment-gallery.component.html',
  styleUrls: ['./treatment-gallery.component.scss']
})
export class TreatmentGalleryComponent implements OnInit, OnDestroy {
  constructor(readonly language: LanguageService) {}

  readonly slides: TreatmentPhotoSlide[] = [
    {
      beforeImage: 'assets/images/before.png',
      afterImage: 'assets/images/after.png'
    },
    {
      beforeImage: 'assets/images/before1.png',
      afterImage: 'assets/images/after1.png'
    },
    {
      beforeImage: 'assets/images/Before11.jpeg',
      afterImage: 'assets/images/After11.jpeg'
    },
  ];
  currentSlide = 0;
  currentPhotos: TreatmentPhotoSlide = this.slides[this.currentSlide];
  autoPlayPaused = false;
  secondsUntilNext = 10;
  private readonly destroy$ = new Subject<void>();
  private readonly autoPlayPaused$ = new BehaviorSubject(false);

  ngOnInit(): void {
    this.autoPlayPaused$.pipe(
      switchMap((paused) => paused ? EMPTY : interval(1_000)),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      if (this.secondsUntilNext === 1) {
        this.next();
      } else {
        this.secondsUntilNext -= 1;
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.autoPlayPaused$.complete();
  }

  previous(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.currentPhotos = this.slides[this.currentSlide];
    this.resetCountdown();
  }

  next(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.currentPhotos = this.slides[this.currentSlide];
    this.resetCountdown();
  }

  toggleAutoPlay(): void {
    this.autoPlayPaused = !this.autoPlayPaused;
    this.autoPlayPaused$.next(this.autoPlayPaused);
  }

  goTo(index: number): void {
    if (index >= 0 && index < this.slides.length) {
      this.currentSlide = index;
      this.currentPhotos = this.slides[this.currentSlide];
      this.resetCountdown();
    }
  }

  private resetCountdown(): void {
    this.secondsUntilNext = 10;
  }
}
