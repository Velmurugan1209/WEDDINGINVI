# Velu & Priya — Scrollytelling Wedding Invite

Mobile-first **GSAP + ScrollTrigger + Lenis** journey (React, Tailwind).

## Run

```bash
npm install
npm run dev
```

## Customize

- **`src/data/weddingConfig.ts`** — names, dates, venue, scroll act timings, boat/walk coordinates
- **`src/components/WeddingStage.tsx`** — master GSAP timeline & layer markup
- **`public/assets/`** — drop PNGs (same filenames as in `ASSETS` in config)

| File | Role |
|------|------|
| `groom.png` / `bride.png` | Couple cutouts |
| `boat-back.svg` / `boat-front.svg` | Boat layers (replace with PNG if needed) |
| `couple-seated.png` | Optional seated pose (or keep SVG placeholder) |
| `shore.svg` / `mandap.svg` / `waves-*.svg` | Scene art |

Portrait cutouts: run `python3 scripts/process-portraits.py` after updating Gemini sources.

## Stack

- React 18 + Vite
- Tailwind CSS 3
- GSAP + ScrollTrigger (single scrubbed timeline, `useLayoutEffect` + `gsap.context`)
- Lenis smooth scroll

## Deploy

```bash
npm run build
```

Ship the `dist/` folder to Vercel / Netlify.