import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-about-doctor',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './about-doctor.component.html',
  styleUrls: ['./about-doctor.component.scss']
})
export class AboutDoctorComponent {
  readonly pillars = [
    { symbol: '◎', title: 'Personalized care', text: 'Time to understand your story, not just your symptoms.' },
    { symbol: '✳', title: 'Natural remedies', text: 'Thoughtful homeopathic care, tailored to the individual.' },
    { symbol: '✓', title: 'No added steroids', text: 'Never stop prescribed medication without advice from your treating clinician.' }
  ];
}
