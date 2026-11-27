# Doctor Yasser Clinics — website

Bilingual (English / Arabic, full RTL) one-page site for Doctor Yasser Clinics, Lusail, Qatar.
React 18 + TypeScript + Vite, Tailwind CSS, Framer Motion, Lucide icons. The English page is
prerendered to static HTML for SEO and fast first paint, then hydrated.

## Run it

```bash
npm install
npm run dev        # local development
npm run build      # production build into dist/ (typecheck → client build → prerender)
npm run preview    # serve dist/ on http://localhost:4173
```

`dist/` is a plain static folder. Upload it to any static host (Netlify, Vercel, Cloudflare Pages,
S3, cPanel…). All paths are relative, so it also works from a sub-folder.

Before the production build, set the public address so canonical, hreflang, Open Graph URLs and
`sitemap.xml` are generated:

```bash
SITE_URL=https://www.example.qa npm run build
```

(or set `siteUrl` in `src/config/clinic.ts`).

## Where to edit things

| What | File |
| --- | --- |
| Phone, WhatsApp, address, plus code, map links, rating, opening hours, doctor credentials, booking endpoint | `src/config/clinic.ts` |
| All English and Arabic copy | `src/i18n/content.ts` |
| Colours, type scale, buttons, form styles | `tailwind.config.js`, `src/styles/index.css` |
| Hero film and stills | `public/media/`, `public/images/` (`scripts/encode-video.sh` rebuilds the film files) |

Facts that are not yet verified are deliberately left empty and hidden by the UI:

- **Opening hours** — only "opens at 9:00 AM" is shown. Add rows to `hours.schedule` to show a full timetable.
- **Doctor credentials / languages** — add verified entries to `doctor.credentials` / `doctor.languages`; the About section shows them automatically.
- **Google links** — `maps.placeUrl` and `maps.reviewsUrl` currently search by plus code / clinic name. Replace them with the exact share links from the clinic's Google Business profile.
- **Social media, email** — empty until provided.

## Appointment requests

With no backend, the form validates the fields, shows a live preview of the message, and opens
WhatsApp (`wa.me/97460003147`) with the formatted request. The page states clearly that the
appointment is confirmed only when the clinic replies. No medical details are requested.

To send requests to a CRM or booking system instead, set `booking.endpoint` in
`src/config/clinic.ts`. The form will `POST` JSON:

```json
{ "name": "", "phone": "+974…", "specialty": "urology|andrology|endocrinology|general",
  "date": "yyyy-mm-dd", "time": "morning|afternoon|evening|any", "message": "",
  "language": "en|ar", "source": "website", "submittedAt": "ISO-8601" }
```

## The hero film

`source-media/clinic-walkthrough-original.mp4` is the original upload (1920×1080, 24 fps, 7.9 s).
The site serves:

| File | Use | Size |
| --- | --- | --- |
| `clinic-walkthrough-1080p.av1.mp4` | desktop, browsers with AV1 | ~3.1 MB |
| `clinic-walkthrough-1080p.mp4` | desktop fallback (H.264) | ~4.3 MB |
| `clinic-walkthrough-portrait.av1.mp4` / `.mp4` | phones & portrait tablets: a centred 720×1080 crop at full source resolution | ~1.6 / 2.8 MB |
| `clinic-walkthrough-tour.mp4` | full-screen viewer with sound, loaded only on request | ~6.5 MB |

Each visitor downloads one hero file. Both encodes score SSIM ≈ 0.992 against the original
(visually lossless). The film is muted, loops with a soft veil over the seam, pauses off-screen,
has a pause button, and falls back to the first-frame poster when autoplay is blocked, when the
visitor prefers reduced motion, or on Data Saver / 2G connections.
