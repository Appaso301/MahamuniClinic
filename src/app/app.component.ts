import { Component, HostBinding } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private readonly language: LanguageService) {}

  @HostBinding('attr.lang')
  get contentLanguage(): string {
    return this.language.currentLanguage === 'mr' ? 'mr' : 'en';
  }
}
