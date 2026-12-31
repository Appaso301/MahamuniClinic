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
      beforeImage: 'assets/images/Before2.jpeg',
      afterImage: 'assets/images/After2.jpeg'
    },
    {
      beforeImage: 'assets/images/Before3.jpeg',
      afterImage: 'assets/images/After3.jpeg'
    },
    {
      beforeImage: 'assets/images/Before4.jpeg',
      afterImage: 'assets/images/After4.jpeg'
    },
    {
      beforeImage: 'assets/images/Before5.jpeg',
      afterImage: 'assets/images/After5.jpeg'
    },
    {
      beforeImage: 'assets/images/Before6.jpeg',
      afterImage: 'assets/images/After6.jpeg'
    },
    {
      beforeImage: 'assets/images/Before7.jpeg',
      afterImage: 'assets/images/After7.jpeg'
    },
    {
      beforeImage: 'assets/images/Before8.jpeg',
      afterImage: 'assets/images/After8.jpeg'
    },
    {
      beforeImage: 'assets/images/Before9.jpeg',
      afterImage: 'assets/images/After9.jpeg'
    },
    {
      beforeImage: 'assets/images/Before10.jpeg',
      afterImage: 'assets/images/After10.jpeg'
    },
    {
      beforeImage: 'assets/images/Before11.jpeg',
      afterImage: 'assets/images/After11.jpeg'
    },
    {
      beforeImage: 'assets/images/Before12.jpeg',
      afterImage: 'assets/images/After12.jpeg'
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
