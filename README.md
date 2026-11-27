# One Solutions website

Marketing site for **One Solutions**, an independent Microsoft technology consulting and business transformation practice in Dubai, UAE.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, GSAP ScrollTrigger and Lenis.

## Run it locally

Requires Node.js 20.9 or newer (Node 22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Edit the content

All text lives in **`content/site.ts`**. Change it there and every page updates.

| What | Where in `content/site.ts` |
| --- | --- |
| Company name, URL, contact details, nav | `site` |
| Home hero | `hero` |
| "The problem" section | `problem` |
| Four pillars | `pillars` |
| How we work (3 steps) | `howWeWork` |
| Technology portfolio | `technology` |
| Industries (home + /industries) | `industries` |
| Nine service lines (/services) | `services` |
| Call to action | `cta` |
| About page | `about` |
| Contact page text | `contactPage` |

### Placeholders to replace before launch

Search the project for `[` to find them:

- `[EMAIL]`, `[PHONE]`, `[WHATSAPP NUMBER]` in `site.contact` (WhatsApp: digits only with country code, e.g. `9715XXXXXXXX`)
- `[FOUNDER NAME]`, `[FOUNDER PHOTO]`, `[FOUNDER BIO …]` in `about.founder`
- `[CASE STUDY: …]` on the Industries page

No client names, testimonials, statistics or certifications are included. Add only real ones.

## Contact form email

The form posts to `app/api/contact/route.ts`.

- **No setup:** submissions are logged to the server console.
- **Send by email:** create a free [Resend](https://resend.com) account, verify your domain, then set these environment variables (see `.env.example`):

```
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=you@yourdomain.com
CONTACT_FROM_EMAIL="One Solutions <hello@yourdomain.com>"
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository and click **Deploy**. No configuration is needed.
3. Optional, in **Project → Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` = your domain, e.g. `https://onesolutions.ae` (used for SEO, sitemap and social cards; defaults to the Vercel URL)
   - The Resend variables above
4. Add your custom domain under **Project → Settings → Domains**.

## Project structure

```
app/                    Routes, metadata, sitemap, robots, icons, OG image, API
components/logo/        LogoMark, logo button, click animation, intro
components/motion/      Smooth scroll, cursor, reveals, magnetic, flow lines, page transitions
components/sections/    Page sections (home, services, contact, navbar, footer)
components/ui/          Buttons, icons, layout helpers
content/site.ts         All website copy
lib/contactSchema.ts    Form validation (zod)
```

## Motion and accessibility notes

- Click the logo (navbar or hero) to play the signature animation. The hero background ripples from the click.
- The intro plays once per browser session.
- All large motion is replaced by simple fades when the visitor has "reduce motion" turned on.
- The custom cursor only appears on devices with a mouse.
