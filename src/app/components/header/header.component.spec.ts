import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { LanguageService } from '../../services/language.service';

describe('HeaderComponent language switcher', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let language: LanguageService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HeaderComponent] });
    fixture = TestBed.createComponent(HeaderComponent);
    language = TestBed.inject(LanguageService);
    fixture.detectChanges();
  });

  it('switches all translated header navigation and actions to Marathi', () => {
    const marathiButton = fixture.nativeElement.querySelectorAll('.language-switch button')[1] as HTMLButtonElement;
    marathiButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.desktop-nav a').textContent.trim()).toBe('मुख्यपृष्ठ');
    expect(fixture.nativeElement.querySelector('.header-book').textContent).toContain('भेटीची वेळ ठरवा');
    expect(language.currentLanguage).toBe('mr');
  });

  it('switches the header back to English', () => {
    language.setLanguage('mr');
    fixture.detectChanges();

    const englishButton = fixture.nativeElement.querySelectorAll('.language-switch button')[0] as HTMLButtonElement;
    englishButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.desktop-nav a').textContent.trim()).toBe('Home');
    expect(language.currentLanguage).toBe('en');
  });
});
