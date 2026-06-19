# Maharishi Vidya Mandir Website

Production-ready Next.js 15 website for Maharishi Vidya Mandir, Melagaram.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Update content

All editable text and configuration lives in `src/content/`:

- `school.ts`: school details, navigation, statistics, testimonials
- `founders.ts`: founder biographies and heritage timeline
- `facilities.ts`: academics and facilities
- `gallery.ts`: gallery image paths and captions

## Replace images

Replace an existing file in `public/images/` while keeping its filename, or add a new file and update its path in `src/content/`.

The generated hero image lives at `public/images/campus/hero-campus.png`. Replace it while keeping the filename, or update `school.heroImage` to another file in `public/images/`.

## Forms

The admissions form uses FormSubmit. Replace the email in `src/components/AdmissionForm.tsx` with the school's confirmed email before launch, then complete FormSubmit's one-time verification.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Keep the detected Next.js settings and deploy.
4. Add the final domain and update `metadataBase`, sitemap, and robots URL if it differs from `mvmmelagaram.edu.in`.
