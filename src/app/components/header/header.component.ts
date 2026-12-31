import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { LanguageService, SupportedLanguage } from '../../services/language.service';
import { MobileNavigationComponent, NavigationLink } from '../mobile-navigation/mobile-navigation.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MobileNavigationComponent, TranslatePipe],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() bookAppointment = new EventEmitter<void>();
  readonly language: LanguageService;
  isMenuOpen = false;
  readonly links: NavigationLink[] = [
    { label: 'Home', href: '#home' },
    { label: 'About Doctor', href: '#about' },
    { label: 'Doctor Certificates', href: '#doctor-certificates' },
    { label: 'Treatments', href: '#treatments' },
    { label: 'Specialities', href: '#specialities' },
    { label: 'Treatment Gallery', href: '#stories' },
    { label: 'Patient Videos', href: '#patient-videos' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' }
  ];

  constructor(language: LanguageService) {
    this.language = language;
  }

  setLanguage(language: SupportedLanguage): void {
    this.language.setLanguage(language);
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
