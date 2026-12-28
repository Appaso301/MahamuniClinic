import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { TranslatePipe } from '../../pipes/translate.pipe';
import { LanguageService, SupportedLanguage } from '../../services/language.service';

interface PatientVideo {
  youtubeId?: string;
  title?: Partial<Record<SupportedLanguage, string>>;
  description?: Partial<Record<SupportedLanguage, string>>;
}

@Component({
  selector: 'app-patient-videos',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './patient-videos.component.html',
  styleUrls: ['./patient-videos.component.scss']
})
export class PatientVideosComponent {
  readonly videos: PatientVideo[] = [
    { youtubeId: 'uBy2o4h6_HY' },
    { youtubeId: 'B22_07efQDY'},
    { youtubeId: 'wWB80P5nUH0'},
  ];
  currentVideoIndex = 0;
  private readonly embedUrlCache = new Map<string, SafeResourceUrl>();

  constructor(
    readonly language: LanguageService,
    private readonly sanitizer: DomSanitizer
  ) {}

  get currentVideo(): PatientVideo {
    return this.videos[this.currentVideoIndex];
  }

  get embedUrl(): SafeResourceUrl | null {
    const id = this.currentVideo.youtubeId;
    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) {
      return null;
    }

    let embedUrl = this.embedUrlCache.get(id);
    if (!embedUrl) {
      embedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube-nocookie.com/embed/${id}?rel=0`
      );
      this.embedUrlCache.set(id, embedUrl);
    }
    return embedUrl;
  }

  previous(): void {
    this.currentVideoIndex = (this.currentVideoIndex - 1 + this.videos.length) % this.videos.length;
  }

  next(): void {
    this.currentVideoIndex = (this.currentVideoIndex + 1) % this.videos.length;
  }

  goTo(index: number): void {
    if (index >= 0 && index < this.videos.length) {
      this.currentVideoIndex = index;
    }
  }
}
