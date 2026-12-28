import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

interface Treatment {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './treatments.component.html',
  styleUrls: ['./treatments.component.scss']
})
export class TreatmentsComponent {
  readonly treatments: Treatment[] = [
    { icon: '✧', title: 'Skin & Hair Care', description: 'Personalized support for acne, eczema, hair fall and other recurring skin and scalp concerns.' },
    { icon: '◌', title: 'Respiratory & Allergies', description: 'Care for seasonal allergies, sinus concerns, asthma and recurring respiratory symptoms.' },
    { icon: '∞', title: 'Chronic & Lifestyle Care', description: 'A whole-person approach to long-term concerns, digestive health and lifestyle-related conditions.' },
    { icon: '♡', title: "Women's & Child Health", description: 'Gentle, individualized care through different stages of women’s health and childhood.' },
    { icon: '⌁', title: 'Joint & Spine Care', description: 'Support for joint stiffness, back discomfort and mobility concerns with ongoing guidance.' },
    { icon: '☼', title: 'Mental Wellness & Stress', description: 'Compassionate support for stress, sleep concerns, emotional balance and everyday wellbeing.' }
  ];
}
