# Form & Focus Personal Training Website

Premium, mobile-first personal trainer service website built from
`PT_SERVICE_WEBSITE_BUILD_BRIEF.md`.

## Technology Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod validation
- Framer Motion
- Lucide icons
- Vitest

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Commands

```bash
npm run dev
npm run lint
npm test
npm run build
npm run start
```

## Project Structure

- `src/app` - routes, metadata, API route, sitemap, robots, and 404
- `src/components` - shared layout, UI, animation, sections, and form components
- `src/config/site.ts` - business contact details, navigation, site URL, and feature flags
- `src/data/services.ts` - consultation, personal training, and online coaching content
- `src/data/faqs.ts` - categorized FAQ answers for the site and future chatbot
- `src/data/testimonials.ts` - fictional showcase client stories and result categories
- `src/data/trainer.ts` - trainer story, image, credentials, and philosophy
- `src/lib/validation.ts` - client and server consultation form schema
- `src/lib/consultation.ts` - mock submission adapter for future email or CRM delivery
- `src/features/chatbot` - future chatbot integration notes only

## Editable Business Details

Update `src/config/site.ts` for:

- Business name
- Phone
- Email
- WhatsApp URL
- Instagram URL
- Location and service area
- Consultation duration
- Public site URL

Update `src/data/trainer.ts` for:

- Trainer name
- Verified qualifications
- Biography
- Specialisations
- Years of experience
- Trainer image

## Services, FAQs, and Testimonials

Services live in `src/data/services.ts`.

FAQs live in `src/data/faqs.ts`.

Testimonials live in `src/data/testimonials.ts`. The current names, stories, and
client images are fictional showcase content and should be replaced with approved
client material before using the site for a real business.

## Images

Generated editorial images are saved under:

```text
public/images/
```

This includes the hero/trainer campaign and three fictional client images. Keep
filenames meaningful and update references in the data files or page components
when replacing them.

## Consultation Submission

The showcase form validates in the browser and completes a simulated submission
flow so the static GitHub Pages deployment remains fully demonstrable.

To accept real enquiries, connect the validated form data to Formspree,
Supabase, Firebase, HubSpot, or another hosted form or CRM endpoint.

Use `.env.example` as the starting environment file.

## Future Chatbot

`features.chatbotEnabled` is set to `false` in `src/config/site.ts`. No chatbot
UI is visible in this build.

When a chatbot is added later, it should reuse the approved services, FAQs,
trainer data, and consultation adapter rather than duplicating business logic.

## Deployment

The project exports statically and deploys to GitHub Pages from `main` through
`.github/workflows/deploy-pages.yml`.

1. Replace fictional showcase business details, credentials, prices, policies,
   and client stories with verified information before using the site publicly.
2. Configure a real form delivery provider when moving beyond showcase mode.
3. Run `npm run lint`, `npm test`, and `npm run build`.
4. Push to `main`; GitHub Actions publishes the generated `out` directory.
