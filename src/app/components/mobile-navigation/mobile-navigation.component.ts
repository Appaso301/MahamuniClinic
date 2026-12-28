import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

export interface NavigationLink {
  label: string;
  href: string;
}

@Component({
  selector: 'app-mobile-navigation',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './mobile-navigation.component.html',
  styleUrls: ['./mobile-navigation.component.scss']
})
export class MobileNavigationComponent {
  @Input() isOpen = false;
  @Input() links: NavigationLink[] = [];
  @Output() linkSelected = new EventEmitter<void>();
  @Output() appointmentSelected = new EventEmitter<void>();
}
