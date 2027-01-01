# Mahamuni Homeopathic Clinic

Responsive Angular website for Mahamuni Homeopathic Clinic in Pune. Built with standalone Angular components and a frontend-only appointment request form.

## Development

```sh
npm install
npm start
```

## Validation

```sh
npm run build
npm test -- --watch=false
```

The project uses the existing Angular 16 setup. Appointment requests are sent through EmailJS. Configure `serviceId`, `templateId`, and `publicKey` in `src/environments/environment.ts`. In the EmailJS template, set the recipient directly to `booking@mahamunihomeopathicclinic.com` and use these template variables: `patient_name`, `phone_number`, `patient_phone`, `visit_place_label`, `visit_place`, `first_visit`, `case_paper_number`, `preferred_date`, `time_slot`, `preferred_time`, `visit_type`, and `health_concern`. For the location line, use `{{visit_place_label}} | {{visit_place}}`. `time_slot` contains the selected Morning/Evening value; `preferred_time` contains its formatted hours. Wadki/Pune dates are limited to the last Saturday of each month; Natepute dates exclude all Saturdays. Case paper details are requested only for Natepute visits and the number is required for returning patients. Restrict the EmailJS service to the clinic website’s allowed origins and configure EmailJS rate limits. Only the EmailJS public key belongs in Angular; never put private keys or Upstash tokens in browser code. An accepted email request still needs clinic confirmation and does not itself book an appointment.

## Clinic details to verify before publishing

- The clinic phone/WhatsApp number is configured in `src/app/models/clinic-info.ts`.
- Update the doctor's registration number in the doctor profile when it is supplied.
- Replace the clearly marked illustrative testimonial content with verified, consented patient feedback.
- Confirm the displayed clinic hours and address details with the clinic.

## Treatment photo gallery

The Treatment Gallery section is linked from the main navigation. Each slide displays a before/after photo pair together, with a 10-second countdown, autoplay, and pause/resume control. The initial pair is `src/assets/images/before.png` and `src/assets/images/after.png`. Add further pairs, treatment names, and doctor notes to the `slides` array in `src/app/components/treatment-gallery/treatment-gallery.component.ts`. Store additional photos under `src/assets/patient-stories/`; provide both English and Marathi notes when available.

The Patient Videos section is also linked from the main navigation. Add consented YouTube video IDs and localized titles/descriptions to the `videos` array in `src/app/components/patient-videos/patient-videos.component.ts`. Videos use YouTube's privacy-enhanced embed domain and display placeholders until IDs are supplied.

The Specialities section lists consultation areas and includes a medical-care disclaimer. It does not promise outcomes or suggest replacing specialist or evidence-based care.
