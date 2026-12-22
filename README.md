<div align="center">

# BR Massage Therapy by Bruna Nowasck

**Time to unwind. Care tailored to you.**

<img src="docs/demo.gif" alt="Recording of the BR Massage Therapy site: the hero, treatments and prices, about me, the studio, reviews and how to find it" width="900">

</div>

Website for BR Massage Therapy, an independent massage therapist in Hanger Lane, West London.
It is a single-page site built with Next.js (App Router), TypeScript and Tailwind CSS, and is ready to deploy on Vercel.

The site has no database, login, payments, contact form, analytics or tracking. All enquiries go to WhatsApp, phone or Instagram.

---

## Updating the content

All business information lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/business.ts` | Name, phone, WhatsApp number, Instagram, address, travel notes, opening hours, payment methods, navigation, **site URL** |
| `src/data/treatments.ts` | Treatments, descriptions, durations and prices (grouped into "Massage" and "Lymphatic drainage & aftercare") |
| `src/data/testimonials.ts` | Client feedback quotes |
| `src/data/images.ts` | Every photo used: file path, size, alt text and crop focus (`position`) |

The WhatsApp links are generated automatically. Each treatment's "Enquire" link opens WhatsApp with a pre-filled message that names the treatment. You can change the wording in `whatsappLink()` in `src/data/business.ts`.

### Replacing a photo

1. Put the new file in `public/images/`. A JPEG at least 1,200px on its longest side is ideal.
2. Update its entry in `src/data/images.ts`: `src`, `width`, `height` (the file's real pixel size) and an accurate `alt`.
3. If a face or detail is cropped badly, adjust `position` (for example `"50% 20%"` moves the crop towards the top).

Next.js resizes and serves modern formats (WebP/AVIF) automatically.

---

## Local development

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

### Useful scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serves the production build locally (run `build` first) |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run check:content` | Checks the built page against the brief: every price, contact link, address line and opening hour, plus that there are no ratings in the structured data and no before-and-after images (run `build` first) |
| `npm run check` | Runs all of the above in order |

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab or Bitbucket.
2. In [Vercel](https://vercel.com/new), choose **Add New → Project** and import the repository.
   Vercel detects Next.js automatically, so keep the default build settings.
3. Click **Deploy**. Your site will be live at a `*.vercel.app` address.
4. **Site URL.** The site's public address is `https://brmassagetherapy.co.uk`. On Vercel it is used automatically for canonical links, social sharing previews, `sitemap.xml`, `robots.txt` and the structured data for search engines, so the `*.vercel.app` address is never treated as the main URL. If the domain ever changes, set `NEXT_PUBLIC_SITE_URL` in **Project → Settings → Environment Variables** (with `https://` and no trailing slash) and redeploy. The logic is in `siteUrl` in `src/data/business.ts`. See `.env.example`.

---

## Connecting your GoDaddy domain

Vercel decides the exact DNS records for your project, so **copy the values Vercel shows you**. Don't use values from a guide, including this one.

1. In Vercel, open your project → **Settings → Domains** and add your domain (e.g. `your-domain.co.uk`).
   Add the `www.` version too when Vercel offers it, and pick which one redirects to the other.
2. Vercel will then list the DNS records it needs for each domain, usually an **A record** for the root domain and a **CNAME record** for `www`. Keep that page open.
3. In GoDaddy, go to **My Products → your domain → DNS** (or **Manage DNS**).
4. For each record Vercel lists:
   - Find any existing record with the same **Type** and **Name** (e.g. the `@` A record or the `www` CNAME). **Edit** it to match Vercel's value, or delete it and add a new one.
   - Enter the **Type**, **Name** and **Value** exactly as Vercel shows them. Leave TTL at the default.
5. Don't change GoDaddy's nameservers unless Vercel tells you to, and leave unrelated records (such as email `MX` records) alone.
6. Return to Vercel's Domains page. It checks the records automatically, and once they're verified Vercel issues the HTTPS certificate. DNS changes can take anywhere from a few minutes to a few hours.
7. Set `NEXT_PUBLIC_SITE_URL` to the final address and redeploy (see above).

---

## Project structure

```
docs/                   demo.mjs records demo.gif, the recording at the top of this README
public/images/          Optimised photographs and logo (named descriptively)
scripts/                check-content.mjs: verifies prices, links and safeguards
src/app/                layout (fonts, metadata), page, icons, OG image, sitemap, robots
src/components/         One component per section (Header, Hero, Treatments, About, Studio, Reviews, FindUs, Footer, MobileCta)
src/data/               All editable business content
```

After changing the design, run `npm run build && node docs/demo.mjs` to record the GIF again. It needs ffmpeg.

## Design and accessibility notes

- **Palette** (from the logo and photography): ivory, sand, deep forest green, and muted gold used sparingly.
  Tokens are defined in `src/app/globals.css`. Every text/background pairing meets WCAG AA contrast.
- **Typography**: Cormorant Garamond for headings and Inter for body text, self-hosted via `next/font`. Visitors' browsers make no requests to Google.
- The header and footer use `#162018`, which is the exact background colour of the supplied logo artwork. The logo appears as supplied and has not been redrawn.
  Its outermost background edge is feathered into that colour so no box edge shows. The lettering itself is pixel-identical to the original.
- The page includes a skip link, semantic landmarks, a keyboard-operable mobile menu (Escape closes it and returns focus), visible focus outlines, and screen-reader text on links that open a new tab.
- On small screens a fixed WhatsApp/call bar is shown, and the footer reserves space so the bar never covers content.
- Smooth scrolling only applies when the visitor hasn't asked for reduced motion. There are no decorative animations.
- No Google Maps embed (to avoid third-party cookies). A directions link is used instead.

## Image notes

- The source images came from the brief PDF (around 1,000px wide). If original, higher-resolution files are available, replacing them will make the photos sharper on large screens.
- `hot-stones-detail.jpg` is a crop of a wider photo, made to remove a product label that mentioned cellulite.
- `massage-oil-in-hand.jpg` is included and listed in `images.ts` but not currently used, in case you want to swap it in.
- **Before-and-after photographs are deliberately not included** (see the launch checklist).

---

## Before launch: owner checklist

These items need the owner's confirmation. They were not invented for the site.

1. **Client feedback permission.** Confirm each client is happy for their words to appear on the website. The quotes are transcribed exactly from the screenshots, including the client's own spelling ("reccomend") and lower-case. Names, dates, star ratings and platform are not shown.
2. **Before-and-after photos (not used).** The brief included two before-and-after images (lymphatic drainage pages). To use them, confirm written client consent and approve them, and check the wording meets UK advertising rules (CAP Code) on claims.
3. **"Qualified massage therapist" wording.** This comes from Bruna's own About text. Confirm it's accurate. No specific qualifications, memberships, insurance or years of experience are listed, and you may wish to add verified ones.
4. **Post-Operative Massage.** No session length was supplied, so none is shown. Confirm the description, and decide whether any requirements (e.g. surgeon's clearance, minimum time after surgery) should be stated. None have been added.
5. **Treatment descriptions.** These were rewritten in measured British English without medical, detox or weight-loss claims. Please read them and confirm you're happy.
6. **Booking and cancellation policy.** None was supplied and none is shown. Add one if you have one.
7. **Domain and site URL.** Connect the domain, then set `NEXT_PUBLIC_SITE_URL` in Vercel.
8. **Optional higher-resolution originals** of the photos and logo (ideally a transparent PNG or SVG logo) would improve sharpness.
9. **Email address.** None was supplied, so none is shown.
