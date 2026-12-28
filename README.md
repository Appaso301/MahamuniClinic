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

The project uses the existing Angular 16 setup. Appointment submissions are local demonstrations only; they are not persisted or sent to the clinic, and the confirmation screen clearly says that clinic confirmation is still required.

## Clinic details to verify before publishing

- The clinic phone/WhatsApp number is configured in `src/app/models/clinic-info.ts`.
- Update the doctor's registration number in the doctor profile when it is supplied.
- Replace the clearly marked illustrative testimonial content with verified, consented patient feedback.
- Confirm the displayed clinic hours and address details with the clinic.

## Treatment photo gallery

The Treatment Gallery section is linked from the main navigation. Each slide displays a before/after photo pair together, with a 10-second countdown, autoplay, and pause/resume control. The initial pair is `src/assets/images/before.png` and `src/assets/images/after.png`. Add further pairs, treatment names, and doctor notes to the `slides` array in `src/app/components/treatment-gallery/treatment-gallery.component.ts`. Store additional photos under `src/assets/patient-stories/`; provide both English and Marathi notes when available.

The Patient Videos section is also linked from the main navigation. Add consented YouTube video IDs and localized titles/descriptions to the `videos` array in `src/app/components/patient-videos/patient-videos.component.ts`. Videos use YouTube's privacy-enhanced embed domain and display placeholders until IDs are supplied.
