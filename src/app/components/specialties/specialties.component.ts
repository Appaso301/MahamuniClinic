import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { TranslatePipe } from '../../pipes/translate.pipe';

interface Specialty {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-specialties',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './specialties.component.html',
  styleUrls: ['./specialties.component.scss']
})
export class SpecialtiesComponent {
  readonly specialties: Specialty[] = [
    {
      icon: '◉',
      title: 'Chronic & Recurrent Respiratory Concerns',
      description: 'Consultations for recurring respiratory symptoms, including in children. Keep pediatric care and prescribed treatment with your child’s clinician.'
    },
    {
      icon: '⌁',
      title: 'Spinal & Neurological Concerns',
      description: 'Enquiries about spondylitis, spondylosis, post-herpetic neuralgia and migraine. New or worsening neurological symptoms need prompt medical evaluation.'
    },
    {
      icon: '✧',
      title: 'Chronic Skin Conditions',
      description: 'Consultations related to vitiligo, psoriasis and chronic eczema. Continue diagnosis and treatment with a qualified dermatologist.'
    },
    {
      icon: '◎',
      title: 'Hip Joint Avascular Necrosis (AVN)',
      description: 'Avascular necrosis (AVN) needs ongoing assessment by an orthopaedic specialist. Do not delay or replace recommended care.'
    },
    {
      icon: '♡',
      title: 'Male & Female Infertility',
      description: 'Consultations for fertility concerns alongside timely evaluation by a qualified fertility specialist.'
    },
    {
      icon: '◇',
      title: 'Complex Cases & Second Opinions',
      description: 'For complex health concerns or people seeking another perspective. This does not replace care from your current specialist or hospital.'
    },
    {
      icon: '✚',
      title: 'Cancer-related Support',
      description: 'Homeopathy is not a proven cancer treatment. Any consultation must be complementary only; never delay or replace oncology care.'
    },
    {
      icon: '∞',
      title: 'Autism & Neurodevelopmental Support',
      description: 'Autism is a neurodevelopmental condition, not an illness to cure. Continue evidence-based developmental, educational and medical supports.'
    }
  ];
}
