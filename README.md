# CCC AI Solutions

The exploratory website for **CCC AI Solutions**, a technology consultancy under Cabo Code & Curate.

The UI is a single pre-rendered Next.js page with light/dark themes, scroll and hero motion, and a working email-backed contact form. There is no database, authentication, analytics or paid service required to run the site.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check the production build:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Enable contact-form email

The form posts to `src/app/api/contact/route.ts`, which sends enquiries through [Resend](https://resend.com) using its HTTPS API. No SDK is required and the API key never reaches the browser.

1. Create a Resend account and an API key.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to your key and destination inbox.
4. Restart `npm run dev` and send yourself a test enquiry from the contact form.

For first tests, leave `CONTACT_FROM_EMAIL` at the default `CCC AI Solutions <onboarding@resend.dev>` and make `CONTACT_TO_EMAIL` the email address on your Resend account. To deliver to any other inbox, verify a domain in Resend and set `CONTACT_FROM_EMAIL` to a sender on that domain.

Until those variables are set, the form validates submissions but shows a clear “not configured yet” message. Basic server-side validation and a hidden honeypot field are included; add provider-level spam protection before a high-traffic launch.

## What is included

- **Home** — positioning and a four-phase working brief with a quiet sequential highlight animation, plus an animated hero orbit.
- **Services** — readiness and workflow assessments, process automation, custom AI agents and applications, integrations and ongoing support.
- **Industries** — positioned as an **industry-agnostic AI consultancy**. Illustrative areas are legal and professional services, retail and commerce, events and hospitality, and general business operations. Events and hospitality are marked as the initial commercial focus, not exclusive markets.
- **Our approach** — Discover, Assess, Implement, Optimise, with scroll-driven section reveals.
- **Projects** — a planned demonstration-project library. The cards remain clearly labelled as concept briefs, not client work, testimonials or evidence of results.
- **Contact** — a working enquiry form alongside explicit placeholders for contact details that have not yet been supplied.
- **Light and dark mode** — a header switch with saved preference, system-preference fallback and no flash of the wrong theme. All artwork adapts through theme-aware colour tokens.
- **Motion with care** — line, orbit, brief-sequence and scroll-reveal motion is disabled or reduced under `prefers-reduced-motion`.

## Project structure

```text
src/
  app/
    api/contact/       Email-backed contact form endpoint
    globals.css        Theme tokens, illustrations, motion and base styles
    layout.tsx         Metadata, fonts and pre-paint theme script
  components/
    contact/           Client-side enquiry form
    layout/            Site header and footer
    sections/          The six sections, hero orbit and original SVG artwork
    ui/                Buttons, labels, logo, icons, section headings, theme switch
  lib/                 Structured content and small utilities
```

All copy and structured content live in `src/lib/content.ts`. The light/dark palettes live in `src/app/globals.css`.

## Before launch

1. Add Resend credentials as above and send a real test message.
2. Replace the `[To be confirmed]` entries in `contactChannels` in `src/lib/content.ts` with verified contact details.
3. Replace the planned demonstration briefs with real, clearly labelled walkthroughs only when they exist.
4. Review the copy and metadata. No client names, testimonials, sector experience claims, case studies or performance results have been added.

## Stack

- Next.js 16 (App Router) with React 19
- TypeScript
- Tailwind CSS 4
- `next/font` for self-hosted Instrument Serif, Manrope and IBM Plex Mono
- Resend HTTPS API for contact-form delivery (no extra dependency)

No UI, icon or animation libraries are used. All artwork is original inline SVG/CSS.
