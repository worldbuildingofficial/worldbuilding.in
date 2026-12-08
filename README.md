# worldbuilding.in

WORLD BUILDING — Digital Marketing & Software Development Company Website.

## Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript, Tailwind CSS v4)
- **3D & Visualization**: Three.js, React Three Fiber, Drei, Natural Earth (`world-atlas` + `topojson-client`)
- **Animations**: GSAP (ScrollTrigger) & Framer Motion
- **Backend Contact Enquiries**: `/api/contact` with server-side validation, honeypot spam protection, rate limiting, and persistent storage (`node:sqlite` locally or Supabase when configured)

## Replacing Optional Media Assets
- **Logo**: Replace `public/images/world-building-logo.svg` or customize `src/components/BrandLogo.tsx`.
- **Office Tour Video**: Place your video at `public/videos/office-tour.mp4` to automatically switch the workspace player from the preview reel to your video.

## Environment Variables (Optional Supabase Storage)
Copy `.env.example` to `.env.local` and set:
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Run the DDL in `supabase/schema.sql` in your Supabase SQL editor. When omitted, enquiries are persisted locally in `data/enquiries.db`.

## Development
```bash
npm install
npm run dev
```
