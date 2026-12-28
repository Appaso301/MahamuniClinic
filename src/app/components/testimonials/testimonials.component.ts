import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

interface Testimonial {
  quote: string;
  name: string;
  location: string;
  treatment: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  readonly testimonials: Testimonial[] = [
    { quote: 'I felt listened to from the very first visit. The time taken to understand my concerns made the whole experience feel personal.', name: 'Patient feedback', location: 'Pune', treatment: 'Skin & Hair Care' },
    { quote: 'The consultations are thoughtful and unhurried. I appreciate having a clear plan and someone who checks in on my progress.', name: 'Patient feedback', location: 'Pune', treatment: 'Chronic Care' },
    { quote: 'A warm, welcoming clinic and a doctor who explains things patiently. I felt comfortable discussing my health concerns.', name: 'Patient feedback', location: 'Pune', treatment: "Women's Health" }
  ];
}
