# Personal Trainer Service Website — Complete AI Build Brief

> Use this file as the single source of truth for Claude Code, Codex, or another coding agent.  
> The goal is to create a polished, production-ready personal trainer service website first.  
> Do **not** build the chatbot, member dashboard, workout tracker, or AI workout generator yet.

---

## 1. Project Mission

Build a premium, trustworthy, mobile-first website for a personal trainer service.

The website must help a visitor:

1. Understand the service quickly.
2. Identify whether the coaching is suitable for them.
3. Trust the trainer.
4. Compare the available coaching options.
5. Book a consultation or submit an enquiry.
6. Receive a clear confirmation after submitting the form.

The main conversion journey is:

```text
Visitor arrives
    ↓
Understands the trainer and service
    ↓
Recognises their fitness goal
    ↓
Reviews coaching options
    ↓
Builds trust through credentials and results
    ↓
Books a consultation
    ↓
Trainer follows up manually
```

The website must feel like a real personal training business website, not a dashboard, template marketplace, AI demo, bodybuilding supplement website, or generic landing page.

---

## 2. Product Scope

### Build now

- Responsive marketing website
- Home page
- Coaching page
- About page
- Results page
- FAQ page
- Consultation booking page
- Privacy Policy page
- Terms and Cancellation Policy page
- Reusable navigation and footer
- Consultation form with validation
- Form success and error states
- Mobile navigation
- Basic SEO metadata
- Accessible keyboard navigation
- Structured data prepared for a local service business
- Centralised service, FAQ, trainer, and testimonial data
- Architecture prepared for a future chatbot integration

### Do not build now

- AI chatbot
- Agentic workflow
- Member account system
- Member dashboard
- Workout tracking
- Meal tracking
- AI workout generation
- Trainer administration portal
- Subscription management
- Payment processing
- Real-time chat
- Complex database
- Social community features

The codebase should be ready for these features later, but they must not appear in the current user interface.

---

## 3. Recommended Technology Stack

Use:

- Latest stable Next.js with App Router
- TypeScript
- Tailwind CSS
- Reusable React components
- Server Components by default
- Client Components only where interaction is required
- React Hook Form for forms
- Zod for validation
- Lucide icons
- Next.js Image component
- ESLint
- Prettier
- Vercel-ready deployment

Optional:

- shadcn/ui for Button, Accordion, Dialog, Sheet, Input, Textarea, and Select
- Framer Motion only for small, subtle animations

Do not add unnecessary dependencies.

Use `npm` unless the existing project already uses another package manager.

---

## 4. Project Setup Behaviour

When this brief is given to a coding agent:

1. Inspect the current repository.
2. If the repository is empty, initialise the project.
3. Create a complete runnable website.
4. Do not stop after creating a plan.
5. Do not create only mockups.
6. Do not leave core pages unfinished.
7. Use editable placeholder business information where real information is unavailable.
8. Add clear comments only where the owner must replace content.
9. Ensure the project runs successfully with:

```bash
npm install
npm run dev
```

10. Ensure a production build succeeds with:

```bash
npm run build
```

---

## 5. Brand Positioning

### Brand personality

The brand should feel:

- Premium
- Calm
- Disciplined
- Professional
- Supportive
- Modern
- Approachable
- Beginner-friendly
- Results-focused without being aggressive

### Avoid

- Neon gym colours
- Harsh bodybuilding imagery
- “No pain, no gain” messaging
- Extreme transformation promises
- Overly masculine design
- Glassmorphism everywhere
- Excessive gradients
- Overuse of black backgrounds
- Huge empty hero sections
- Generic AI-generated wording
- Too many cards
- Too many icons
- Dashboard-style layouts
- Fake statistics
- Fake testimonials
- Fake trainer qualifications

---

## 6. Editable Brand Information

Create a central configuration file for all editable business information.

Suggested file:

```text
src/config/site.ts
```

Use placeholders like these:

```ts
export const siteConfig = {
  name: "Form & Focus Personal Training",
  shortName: "Form & Focus",
  description:
    "Personal training designed around your goals, experience, and lifestyle.",
  phone: "+65 0000 0000",
  email: "hello@example.com",
  whatsapp: "https://wa.me/6500000000",
  instagram: "https://instagram.com/",
  location: "Singapore",
  serviceArea: "Singapore",
  consultationDuration: "30 minutes",
  bookingUrl: "/book",
};
```

Every page must use this central configuration instead of repeating business details manually.

---

## 7. Visual Design System

### Design direction

Use a warm editorial fitness style with strong typography, high-quality photography, clean layouts, and clear calls to action.

The website should feel polished enough for a premium personal trainer while remaining welcoming to beginners.

### Colour palette

Use CSS variables and Tailwind theme tokens.

```css
--background: #f7f6f1;
--surface: #ffffff;
--surface-muted: #efeee8;
--text-primary: #17201b;
--text-secondary: #59615c;
--border: #dfe3df;
--primary: #1f5b45;
--primary-hover: #184a38;
--primary-soft: #dcebe3;
--accent: #c8834a;
--success: #2f7a52;
--error: #b54747;
```

Dark charcoal may be used for the footer or selected content sections, but the overall site should remain light and readable.

### Typography

Preferred:

- Headings: Manrope
- Body: Inter

Fallback:

```css
font-family: Arial, Helvetica, sans-serif;
```

Typography scale:

- Hero heading: `clamp(2.5rem, 6vw, 5.5rem)`
- Page heading: `clamp(2.2rem, 4vw, 4rem)`
- Section heading: `clamp(1.8rem, 3vw, 3rem)`
- Card heading: `1.2rem–1.5rem`
- Body text: `1rem–1.125rem`
- Small text: `0.875rem`

Use comfortable line height and avoid overly wide paragraphs.

### Layout

- Maximum content width: 1200–1280px
- Main horizontal padding:
  - Mobile: 20px
  - Tablet: 32px
  - Desktop: 48px
- Section spacing:
  - Mobile: 72px
  - Desktop: 112px
- Card radius: 16px
- Button radius: 999px or 12px
- Borders: subtle, 1px
- Shadows: very soft and limited

### Buttons

Primary button:

- Solid deep green
- White text
- Strong contrast
- Slight hover lift
- Visible focus ring

Secondary button:

- Transparent or white
- Dark text
- Border
- Clear hover state

Button labels should be direct:

- Book a Consultation
- Explore Coaching
- View Coaching Options
- Meet Your Trainer
- Start Your Enquiry

Do not use vague labels such as “Learn More” when a more specific label is possible.

---

## 8. Photography Direction

Use natural, professional fitness photography.

Preferred image themes:

- Trainer speaking with a client
- Correcting exercise form
- Beginner-friendly strength training
- Functional training
- Calm gym environment
- Realistic body types
- Friendly consultation moments
- Detail shots of equipment and movement

Avoid:

- Extreme bodybuilding poses
- Aggressive facial expressions
- Overly sexualised imagery
- Dark, intimidating gym photos
- Before-and-after images without permission
- Fake transformation imagery

If real photographs are not supplied:

1. Add elegant neutral placeholders.
2. Store images in `public/images`.
3. Use meaningful filenames.
4. Add comments showing where real trainer photography should replace placeholders.
5. Do not use broken remote image URLs.

Suggested files:

```text
public/images/hero-trainer.jpg
public/images/trainer-profile.jpg
public/images/coaching-session.jpg
public/images/online-coaching.jpg
public/images/result-strength.jpg
public/images/result-confidence.jpg
```

---

## 9. Website Sitemap

```text
/
├── coaching
├── about
├── results
├── faq
├── book
├── privacy
└── terms
```

Main navigation:

```text
Logo
Home
Coaching
About
Results
FAQ
Book a Consultation
```

Mobile navigation:

- Hamburger button
- Slide-out sheet
- Same navigation links
- Full-width booking button
- Escape key closes the menu
- Focus is trapped correctly
- Menu closes after selecting a link

---

## 10. Shared Components

Create reusable components.

Suggested structure:

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── coaching/page.tsx
│   ├── about/page.tsx
│   ├── results/page.tsx
│   ├── faq/page.tsx
│   ├── book/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── api/consultation/route.ts
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── MobileNav.tsx
│   │   ├── Footer.tsx
│   │   └── PageShell.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── TrustBar.tsx
│   │   ├── GoalCards.tsx
│   │   ├── ServicesPreview.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── TrainerPreview.tsx
│   │   ├── TestimonialsPreview.tsx
│   │   ├── FAQPreview.tsx
│   │   └── FinalCTA.tsx
│   ├── forms/
│   │   └── ConsultationForm.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Container.tsx
│       ├── SectionHeading.tsx
│       ├── ServiceCard.tsx
│       ├── TestimonialCard.tsx
│       ├── GoalCard.tsx
│       ├── Badge.tsx
│       └── Accordion.tsx
├── config/
│   └── site.ts
├── data/
│   ├── services.ts
│   ├── testimonials.ts
│   ├── faqs.ts
│   └── trainer.ts
├── lib/
│   ├── utils.ts
│   ├── validation.ts
│   └── consultation.ts
└── types/
    └── index.ts
```

---

# 11. Home Page

The homepage must use this section order.

## 11.1 Header

Requirements:

- Sticky header
- Light blurred background after scroll
- Logo at left
- Navigation in centre or right
- Primary booking button
- Mobile menu
- Active navigation state where appropriate
- Header height around 72–80px
- No oversized logo

---

## 11.2 Hero Section

### Headline

```text
Personal training built around your life.
```

### Supporting copy

```text
Build strength, improve fitness, and create sustainable habits through personalised coaching designed around your goals, experience, and schedule.
```

### Primary action

```text
Book a Consultation
```

### Secondary action

```text
Explore Coaching
```

### Supporting note

```text
Beginner-friendly • Personalised programmes • Online and in-person options
```

### Visual layout

Desktop:

- Two-column layout
- Copy on left
- Large trainer image on right
- Small floating proof card may be used, but only one

Mobile:

- Copy first
- Buttons full width or stacked
- Image below the actions
- Avoid excessive hero height

Do not place a chatbot or fake chat widget in the hero.

---

## 11.3 Trust Bar

Display four concise trust items:

```text
Certified coaching
Personalised programmes
Beginner-friendly support
Online and in-person options
```

Use check icons or simple separators.

Only present information as factual if it is confirmed. Qualification names must remain editable placeholders.

---

## 11.4 Who This Is For

Section heading:

```text
Coaching for where you are now—and where you want to go.
```

Intro:

```text
Whether you are starting from the beginning or ready to train with more structure, your programme should fit your real life.
```

Cards:

### Start with confidence

```text
Learn how to train safely, use equipment correctly, and follow a clear plan without feeling overwhelmed.
```

### Build strength

```text
Improve technique, develop full-body strength, and progress through a programme that adapts with you.
```

### Improve fitness

```text
Increase energy, movement quality, and endurance through practical training that supports your lifestyle.
```

### Stay consistent

```text
Create a realistic routine with accountability, guidance, and regular progress reviews.
```

Use simple line icons. Avoid cartoon illustrations.

---

## 11.5 Coaching Services Preview

Section heading:

```text
Choose the level of support that suits you.
```

Display three service cards.

### Fitness Consultation

Description:

```text
A focused conversation to understand your goals, experience, schedule, and the support that would suit you best.
```

Include:

- Goal discussion
- Training history review
- Coaching recommendation
- Approximately 30 minutes

CTA:

```text
Book a Consultation
```

### One-to-One Personal Training

Description:

```text
Personal coaching for clients who want direct guidance, clear instruction, and a programme built around their progress.
```

Include:

- Personalised sessions
- Exercise technique coaching
- Programme adjustments
- Progress reviews

CTA:

```text
Explore Personal Training
```

### Online Coaching

Description:

```text
Structured coaching for clients who train independently but want a personalised programme, accountability, and regular support.
```

Include:

- Personalised programme
- Scheduled check-ins
- Progress review
- Training guidance

CTA:

```text
Explore Online Coaching
```

Use editable price placeholders such as:

```text
From $___
```

Do not invent prices.

---

## 11.6 How It Works

Section heading:

```text
A clear path from your first conversation to consistent progress.
```

Use four numbered steps.

### 01 — Book a consultation

```text
Tell us about your goals, training experience, preferred schedule, and the support you are looking for.
```

### 02 — Meet your trainer

```text
Discuss your starting point, ask questions, and decide whether the coaching approach is right for you.
```

### 03 — Receive your plan

```text
Your coaching plan is structured around your goals, available time, and current experience.
```

### 04 — Train and progress

```text
Complete your sessions, review progress, and adjust the plan as your strength and confidence improve.
```

On mobile, display vertically. On desktop, use a clean horizontal progression or two-by-two grid.

---

## 11.7 Trainer Preview

Section heading:

```text
Coaching that meets you where you are.
```

Copy:

```text
Training should challenge you without making you feel lost or judged. The coaching approach combines clear instruction, realistic planning, and consistent support so you can train with confidence and make sustainable progress.
```

Display:

- Trainer photograph
- Trainer name placeholder
- Qualification placeholder
- Main specialisations
- Years of experience placeholder
- Location
- Short philosophy
- Link to About page

Example editable details:

```text
[Trainer Name]
Certified Personal Trainer
Strength Training • Beginner Coaching • Sustainable Fitness
```

CTA:

```text
Meet Your Trainer
```

---

## 11.8 Results Preview

Section heading:

```text
Progress that goes beyond the scale.
```

Supporting copy:

```text
Good coaching can improve strength, confidence, consistency, technique, and the way training fits into everyday life.
```

Create three testimonial cards using clearly marked placeholder content.

Example placeholders:

```text
“[Add a real client testimonial here. Focus on the customer’s experience, confidence, consistency, or measurable progress.]”
— Client name, service type
```

Do not write fake customer claims. Clearly label placeholder testimonials in source data.

Add result categories:

- Stronger movement
- Better training consistency
- Improved confidence
- Clearer exercise technique

CTA:

```text
View Client Experiences
```

---

## 11.9 FAQ Preview

Show five questions:

1. Is personal training suitable for beginners?
2. What happens during the first consultation?
3. Do I need a gym membership?
4. Do you provide online coaching?
5. How often should I train?

Link to the full FAQ page.

---

## 11.10 Final CTA

Heading:

```text
Ready to train with a clearer plan?
```

Copy:

```text
Book an initial consultation to discuss your goals, experience, and preferred training schedule.
```

Primary CTA:

```text
Book Your Consultation
```

Secondary information:

```text
No pressure. The consultation is an opportunity to ask questions and decide whether the service is right for you.
```

---

## 11.11 Footer

Include:

- Brand name
- One-sentence description
- Navigation links
- Contact email
- Phone or WhatsApp
- Instagram
- Service location
- Privacy Policy
- Terms and Cancellation Policy
- Current year copyright

Use a dark charcoal background with high contrast.

---

# 12. Coaching Page

Page goal:

Explain the service options clearly and help visitors choose the right support.

## Hero

Heading:

```text
Personalised coaching for real life.
```

Copy:

```text
Choose a coaching format based on how you prefer to train, the support you need, and the goals you are working towards.
```

## Service sections

Create detailed sections for:

1. Fitness Consultation
2. One-to-One Personal Training
3. Online Coaching

Each section must include:

- Who it is for
- What is included
- How it works
- Format
- Duration
- Pricing placeholder
- Expected communication
- Clear CTA
- Frequently asked question specific to that service

## Service comparison

Use a responsive comparison layout.

Do not use a wide desktop table on mobile.

Possible fields:

- Coaching format
- Personalised programme
- Live trainer support
- Check-ins
- Technique feedback
- Progress reviews
- Suitable for beginners
- Location
- Starting price

On mobile, convert each plan into its own comparison card.

## Closing CTA

```text
Not sure which option is right for you?
```

```text
Book a consultation and receive a recommendation based on your goals, experience, and schedule.
```

---

# 13. About Page

Page goal:

Build trust through the trainer’s story, philosophy, qualifications, and approach.

## Hero

Heading:

```text
A supportive approach to stronger, more confident training.
```

## Trainer story

Use editable placeholders for:

- Trainer name
- Background
- Reason for becoming a trainer
- Who they enjoy coaching
- Their view on sustainable progress
- Their approach to beginners

Avoid exaggerated claims.

## Qualifications

Create a clean credentials list.

Example placeholders:

```text
[Personal Training Certification]
[First Aid / CPR Certification]
[Relevant Strength or Nutrition Qualification]
[Professional Membership]
```

Add a note in the data file:

```text
Replace all qualification placeholders with verified credentials before publishing.
```

## Coaching philosophy

Use these principles:

- Clear instruction
- Sustainable progression
- Safe technique
- Realistic planning
- Open communication
- No judgement
- Long-term consistency

## What clients can expect

- A plan based on their goals
- Clear exercise explanations
- Progressions that match their ability
- Honest feedback
- Regular review
- A supportive environment

## Final CTA

```text
Let’s discuss what you want to achieve.
```

Button:

```text
Book a Consultation
```

---

# 14. Results Page

Page goal:

Show evidence of customer experience without creating unrealistic expectations.

## Hero

Heading:

```text
Real progress looks different for everyone.
```

Copy:

```text
Results may include greater strength, improved confidence, better technique, stronger habits, and a more consistent relationship with training.
```

## Result categories

Create sections or filters for:

- Strength
- Confidence
- Consistency
- Technique
- General fitness

## Testimonials

Use placeholder data until approved testimonials are available.

Each card supports:

- Client first name
- Service type
- Starting challenge
- Coaching experience
- Result
- Optional approved image
- Optional date

Do not publish:

- Medical claims
- Guaranteed weight loss
- Fabricated statistics
- Unapproved images
- Fake reviews

## Transformation image support

Build the component so before-and-after images can be added later, but do not include fake images now.

Add consent reminder in code comments.

---

# 15. FAQ Page

Use an accessible accordion.

Group questions by category.

## Getting started

- Is personal training suitable for beginners?
- What happens during the first consultation?
- How do I know which service is right for me?
- Do I need previous gym experience?

## Training

- How long is each session?
- How often should I train?
- Can the programme be adjusted?
- What should I bring to a session?
- Do I need a gym membership?

## Online coaching

- How does online coaching work?
- How do check-ins work?
- Can I train at home?
- How is exercise technique reviewed?

## Bookings and payments

- How do I book?
- What payment methods are accepted?
- What is the cancellation policy?
- Can I reschedule a session?
- Are packages refundable?

## Health and safety

- What if I have an injury?
- Is personal training medical treatment?
- Should I speak to a doctor before starting?
- What happens if I feel pain during training?

Health-related answers must be cautious and must not provide diagnosis.

---

# 16. Consultation Booking Page

Page goal:

Collect enough information for the trainer to follow up without overwhelming the visitor.

## Page introduction

Heading:

```text
Book your consultation.
```

Copy:

```text
Share a few details about your goals and availability. The trainer will follow up to confirm the next step.
```

## Form fields

### Contact details

- Full name
- Email
- Phone number
- Preferred contact method:
  - Email
  - Phone
  - WhatsApp

### Training details

- Main goal:
  - Build strength
  - Improve general fitness
  - Lose body fat
  - Improve confidence
  - Return to exercise
  - Other
- Current experience:
  - New to training
  - Some experience
  - Regularly training
- Preferred coaching:
  - One-to-one personal training
  - Online coaching
  - Not sure yet
- Preferred training location:
  - In person
  - Online
  - Flexible
- Preferred days
- Preferred time:
  - Morning
  - Afternoon
  - Evening
- Additional message

### Consent

Required checkbox:

```text
I agree that my information may be used to respond to this consultation request, as explained in the Privacy Policy.
```

Optional checkbox:

```text
I would like to receive occasional service updates.
```

Do not preselect the optional marketing checkbox.

## Validation

Use Zod.

Requirements:

- Name: minimum 2 characters
- Email: valid format
- Phone: allow common international formats
- Goal: required
- Experience: required
- Coaching preference: required
- Consent: must be true
- Message: maximum 1000 characters

Display clear inline errors.

## Submission behaviour

Create:

```text
POST /api/consultation
```

Default implementation:

- Validate again on the server
- Add a small artificial delay only in development if needed
- Return a structured success response
- Do not store sensitive information in logs
- Provide an adapter function for future email or CRM integration

Suggested interface:

```ts
type ConsultationSubmission = {
  fullName: string;
  email: string;
  phone: string;
  preferredContactMethod: "email" | "phone" | "whatsapp";
  goal: string;
  experience: string;
  coachingPreference: string;
  trainingLocation: string;
  preferredDays: string[];
  preferredTime: string;
  message?: string;
  marketingConsent: boolean;
  privacyConsent: true;
};
```

Create a service file:

```text
src/lib/consultation.ts
```

Expose:

```ts
submitConsultation(data)
```

The implementation should be easy to replace with:

- Resend
- Formspree
- Supabase
- Firebase
- HubSpot
- Another CRM

## Success state

After submission:

Heading:

```text
Your consultation request has been received.
```

Copy:

```text
Thank you for sharing your details. The trainer will review your request and contact you using your preferred method.
```

Actions:

- Return to Home
- View Coaching Options

Do not instantly claim that a booking is confirmed. This is a request until the trainer follows up.

## Error state

Show:

```text
We could not submit your request. Please try again or contact us directly.
```

Include direct contact details.

---

# 17. Privacy Page

Create a readable placeholder policy, clearly marked for legal review.

Include:

- Information collected
- How information is used
- Contact and consultation enquiries
- Website analytics
- Cookies
- Data sharing
- Data retention
- Security
- User rights
- Contact information
- Policy updates

Add a notice in the source file:

```text
This template must be reviewed and adapted to the business’s location, services, and legal requirements before publication.
```

---

# 18. Terms and Cancellation Page

Include editable sections:

- Service scope
- Consultation requests
- Session booking
- Payments
- Package validity
- Rescheduling
- Late cancellation
- No-show policy
- Refund policy
- Client responsibilities
- Health and medical responsibility
- Trainer responsibilities
- Limitation of liability
- Intellectual property
- Changes to services
- Contact details

Do not invent a cancellation window. Use:

```text
[Insert cancellation notice period]
```

---

# 19. Accessibility Requirements

Target WCAG 2.2 AA.

Requirements:

- Semantic HTML
- One `h1` per page
- Logical heading order
- Keyboard-accessible navigation
- Visible focus states
- Sufficient colour contrast
- Alt text for meaningful images
- Empty alt text for decorative images
- Form labels connected to inputs
- Error messages announced correctly
- `aria-live` for submission status
- Accordion state exposed to assistive technology
- Mobile menu focus management
- Minimum touch target around 44px
- Respect `prefers-reduced-motion`
- Do not rely on colour alone

---

# 20. Responsive Design Requirements

Test at:

- 360px
- 390px
- 768px
- 1024px
- 1280px
- 1440px

Mobile requirements:

- No horizontal scrolling
- Stacked content
- Full-width form controls
- Full-width CTA buttons where appropriate
- Service cards stack vertically
- Comparison content becomes cards
- Navigation remains easy to use
- Text remains readable
- Images maintain correct aspect ratio
- Booking CTA remains visible without covering content

Desktop requirements:

- Balanced page width
- No excessive empty space
- No overly long text lines
- Clear section rhythm
- Strong visual hierarchy

---

# 21. Interaction and Animation

Use subtle animations only:

- Button hover
- Card hover
- Image reveal
- Accordion transition
- Small section fade-in
- Header background transition on scroll

Rules:

- Motion duration around 150–350ms
- No bouncing elements
- No auto-playing carousels
- No scroll-jacking
- No excessive parallax
- Disable or reduce motion when requested by the user’s system settings

---

# 22. SEO Requirements

Create unique metadata for every page.

Example homepage metadata:

```ts
export const metadata = {
  title: "Personal Training in Singapore | Form & Focus",
  description:
    "Personalised personal training and online coaching designed around your goals, experience, and lifestyle.",
};
```

Include:

- Page titles
- Meta descriptions
- Open Graph metadata
- Twitter card metadata
- Canonical URL support
- `sitemap.ts`
- `robots.ts`
- Descriptive URLs
- Internal links
- Image alt text
- Local service language where relevant

Prepare JSON-LD for a local service business using editable configuration values.

Do not include false ratings, reviews, prices, or opening hours.

---

# 23. Performance Requirements

- Use Next.js Image
- Optimise image sizes
- Use modern image formats where possible
- Avoid unnecessary client-side JavaScript
- Lazy-load below-the-fold images
- Use Server Components by default
- Keep animations lightweight
- Avoid large dependency packages
- Prevent layout shift
- Ensure acceptable Lighthouse performance
- Ensure production build is free from warnings caused by project code

---

# 24. Content Data Structure

## Services

Suggested type:

```ts
export type Service = {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  audience: string[];
  features: string[];
  format: string;
  duration: string;
  priceLabel: string;
  ctaLabel: string;
  ctaHref: string;
};
```

## Trainer

```ts
export type TrainerProfile = {
  name: string;
  title: string;
  biography: string[];
  philosophy: string;
  specialisations: string[];
  qualifications: string[];
  yearsExperience: string;
  location: string;
  image: string;
};
```

## Testimonial

```ts
export type Testimonial = {
  id: string;
  name: string;
  service: string;
  quote: string;
  resultCategory: "strength" | "confidence" | "consistency" | "technique";
  image?: string;
  isPlaceholder: boolean;
};
```

## FAQ

```ts
export type FAQItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};
```

Centralising this information is important because a future chatbot should use the same approved service and FAQ content.

---

# 25. Future Chatbot Readiness

Do not build the chatbot now.

Prepare the website for it by:

1. Keeping service information in structured data files.
2. Keeping FAQs in structured data files.
3. Keeping trainer information in one configuration source.
4. Keeping booking submission logic behind one reusable function.
5. Keeping a future chat launcher location available in the bottom-right corner.
6. Avoiding a fake or disabled chat button.
7. Creating a feature flag:

```ts
export const features = {
  chatbotEnabled: false,
};
```

8. Creating an empty future folder only if useful:

```text
src/features/chatbot/
```

Do not add unfinished UI from this folder to the page.

Future chatbot actions may include:

- Explain services
- Compare coaching options
- Answer FAQs
- Submit a consultation request
- Check consultation availability
- Escalate to the trainer

The future chatbot must reuse the existing service data and booking process rather than creating duplicate logic.

---

# 26. Error Handling and Empty States

Handle:

- Missing images
- Empty testimonial data
- Form submission errors
- Invalid routes
- Loading states
- JavaScript-disabled fallback where practical

Create a custom `not-found.tsx` page.

404 copy:

```text
This page could not be found.
```

Actions:

- Return Home
- View Coaching

---

# 27. Security and Privacy Basics

- Never expose environment secrets in client code
- Validate form data on client and server
- Do not log full consultation submissions
- Add basic rate-limit integration notes
- Protect against spam with a hidden honeypot field
- Add a placeholder for CAPTCHA only if spam becomes a problem
- Escape and sanitise user-provided content
- Do not collect unnecessary medical information
- Do not request national identity numbers
- Do not send sensitive health data through analytics

Suggested `.env.example`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONSULTATION_DELIVERY_MODE=mock
RESEND_API_KEY=
CONSULTATION_TO_EMAIL=
```

---

# 28. Analytics Preparation

Do not force a specific analytics provider.

Create a simple event helper that can later support:

- Consultation CTA clicked
- Coaching page viewed
- Consultation form started
- Consultation form submitted
- Phone link clicked
- WhatsApp link clicked
- Instagram link clicked

Do not track form field values.

Suggested events:

```text
consultation_cta_clicked
consultation_form_started
consultation_form_submitted
service_viewed
contact_method_clicked
```

---

# 29. Testing Requirements

Create tests where practical.

At minimum, verify:

- Navigation links work
- Mobile menu opens and closes
- FAQ accordion is keyboard accessible
- Form validation works
- Required consent is enforced
- Successful form submission shows confirmation
- Failed submission shows an error state
- All pages render
- No horizontal overflow at mobile widths
- Build succeeds

Use the existing testing stack if one is already configured.

---

# 30. README Requirements

Create a useful `README.md` containing:

- Project overview
- Technology stack
- Setup steps
- Development commands
- Build command
- Project structure
- Where business details are edited
- Where services are edited
- Where FAQs are edited
- Where testimonials are edited
- How to replace images
- How consultation submission works
- How to switch from mock mode to a real delivery provider
- How the future chatbot can integrate
- Deployment instructions for Vercel

---

# 31. Page Content Checklist

Before considering the project complete, confirm that these exist:

## Home

- Header
- Hero
- Trust indicators
- Audience or goal cards
- Service preview
- How it works
- Trainer preview
- Results preview
- FAQ preview
- Final CTA
- Footer

## Coaching

- Page hero
- Detailed service sections
- Service comparison
- Coaching process
- CTA

## About

- Trainer story
- Qualifications
- Philosophy
- Client expectations
- CTA

## Results

- Result categories
- Testimonial layout
- Placeholder handling
- CTA

## FAQ

- Categorised accessible accordion
- Health and safety answers
- Booking answers

## Book

- Complete form
- Client validation
- Server validation
- Success state
- Error state
- Privacy consent

## Legal

- Privacy template
- Terms and cancellation template
- Legal review notices in source

---

# 32. Definition of Done

The project is complete when:

- All required pages exist.
- The design is consistent and polished.
- The website is responsive.
- The main CTAs lead to the booking page.
- The consultation form validates correctly.
- Submission success and error states work.
- All business content is editable from central files.
- No fake qualification or result is presented as real.
- No chatbot UI is visible.
- The architecture supports a chatbot later.
- Accessibility basics are implemented.
- SEO metadata is present.
- The development server runs.
- The production build passes.
- The README explains how to maintain the site.

---

# 33. Final Coding Agent Instruction

Build the complete website described in this document.

Work in implementation mode, not planning-only mode.

Use professional judgement where minor details are unspecified, but preserve the stated design direction, scope, content structure, accessibility requirements, and future chatbot readiness.

Do not add unrelated features.

Do not build the chatbot yet.

Do not create a member dashboard.

Do not use fake social proof.

After implementation:

1. Run linting.
2. Run available tests.
3. Run the production build.
4. Fix all project-related errors.
5. Summarise the completed pages and components.
6. List only the business details and assets the owner still needs to replace.
