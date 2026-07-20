# Feedback for Siddharth

A mobile-first, multi-step feedback form with a premium, Typeform-inspired
experience: a landing screen, a locked 6-second intro modal, a validated
feedback form, and an animated success flow. Successful submissions send an
email notification via EmailJS.

## Tech stack

- **React 19** + **TypeScript** (strict, no `any`)
- **Vite** for dev/build
- **Tailwind CSS v4** for styling
- **React Hook Form** + **Zod** for form state and validation
- **Framer Motion** for animation
- **EmailJS** for backend-less email notifications

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run lint     # eslint
```

## Email configuration

Copy `.env.example` to `.env` and fill in your EmailJS credentials:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Create an EmailJS email template that uses these variables:

```
Subject: New Feedback Submission

Someone has submitted your feedback form.

Name: {{user_name}}
Relationship: {{relationship}}
Submission Time: {{timestamp}}

Positives: {{positives}}
Negatives: {{negatives}}
Expectations: {{expectations}}
```

> If the env vars are left unset the app runs in **demo mode** — it simulates a
> successful send (with a short delay) so the full UX works without credentials.
> See [`src/services/email.ts`](src/services/email.ts).

## Experience flow

1. **Landing screen** — centered welcome with a single `Start` CTA.
2. **Intro modal** — a locked modal (no close / cancel / X, no backdrop or
   Escape dismissal) that auto-closes after exactly 6 seconds.
3. **Feedback form** — four sections with live validation and per-field
   character counters. Submit enables only when: name filled, relationship
   selected, ≥3 positives, ≥3 negatives, and ≥1 expectation.
4. **Success modal** — a `Thank You ❤️` confirmation with a single `Continue`.
5. **Final screen** — an animated `Response Recorded` success screen.

## Project structure

```
src/
├─ components/
│  ├─ Button/           # animated, accessible button + spinner
│  ├─ Input/            # Input + native Select
│  ├─ TextArea/         # reusable multi-line field
│  ├─ Modal/            # base Modal + IntroModal + SuccessModal
│  ├─ CharacterCounter/ # live "45 / 100" counter
│  ├─ FormField/        # PointField (input + counter wired to RHF)
│  ├─ Section/          # titled form section
│  ├─ LandingScreen/
│  └─ SuccessScreen/    # final screen + confetti + checkmark
├─ pages/
│  └─ FeedbackForm/     # the main form page
├─ hooks/               # useFeedbackForm, useFocusTrap, useLockBodyScroll
├─ schemas/             # Zod validation schema (input/output types)
├─ services/            # email.ts (EmailJS)
├─ types/               # domain types
├─ utils/               # cn(), Framer Motion variants
└─ constants/           # form rules and copy
```

## Accessibility

Semantic HTML, associated labels, `aria-*` wiring, visible focus states,
keyboard navigation, a focus-trapped modal, and `prefers-reduced-motion`
support are all built in.
