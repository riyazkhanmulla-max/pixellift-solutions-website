# PixeLift Solutions Website

A responsive, AI-first business transformation website built with Next.js, React and TypeScript.

## Included in the current site

- Premium responsive homepage: hero, business challenges, three solution pillars, connected workflow, interactive industry explorer, why PixeLift Solutions, approach, insights and contact
- Editorial insights section with three in-depth articles served from `/insights/[slug]` (statically generated)
- AI & Business Automation, Digital & Enterprise Technology, and partner-led Digital Marketing positioning
- Contact enquiry form with server-side validation (unchanged `/api/contact` route)
- Optional email delivery through Resend
- WhatsApp and email contact links configured through environment variables
- SEO metadata, Open Graph/Twitter cards, structured data, robots.txt and sitemap
- Baseline security headers configured in `next.config.mjs`
- Design system in `app/globals.css` with Sora + IBM Plex Sans loaded through `next/font`, and CSS Modules per section
- No CRM or AI enquiry automation is connected yet; the code is structured so these can be added in a later phase.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure business contact details

Edit `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=hello@yourdomain.com

RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=hello@yourdomain.com
CONTACT_FROM_EMAIL=PixeLift Solutions Website <website@yourdomain.com>
```

- WhatsApp number: digits only, including country code, no plus sign or spaces.
- Contact email: the email displayed on the site.
- Resend: create an API key and verify the sending domain before enabling form email delivery.
- The contact form intentionally reports a configuration message until the email service is configured. Do not publish a form that appears to work but silently discards enquiries.

## Production build

```bash
npm run build
npm run start
```

## Deployment notes

This project is intended for a Linux VPS and can be deployed behind Nginx. Before deployment, inspect the existing VPS services and choose an unused local port. Do not replace existing Nginx or Docker configurations blindly.

A production deployment should:
1. Install Node.js 20.9+ or build a Docker image.
2. Set production environment variables securely on the server.
3. Build with `npm run build`.
4. Run `npm run start` behind Nginx or use a separately managed Docker Compose service.
5. Configure HTTPS and verify the domain.
6. Test contact form delivery and WhatsApp links.

## Next planned phase: CRM and AI enquiry handling

Recommended staged additions:
1. Persist enquiries in PostgreSQL with consent, timestamps and status.
2. Add a lightweight lead inbox with assignment, notes and follow-up status.
3. Add email notifications and duplicate/spam controls.
4. Add an AI assistant for FAQ responses and enquiry classification.
5. Add WhatsApp Business Platform integration only after the business number, Meta configuration, templates and consent flows are ready.
6. Add human handoff and audit logs. AI should not quote prices, make commitments or send customer-facing commercial terms unless approved rules and integrations explicitly allow it.

## Important before launch

Replace the placeholder email and WhatsApp values, verify the domain and email sender, review privacy/legal wording for the markets served, and test the contact form end to end.
