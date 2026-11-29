# FORGE ATHLETICS

Cinematic, animation-driven multi-page website for **FORGE ATHLETICS**, built with React, Vite, React Router, GSAP + ScrollTrigger, Lenis smooth scrolling, Framer Motion, and Remotion-rendered motion loops.

## Features

- **6 Animated Pages**: Home (`/`), Programs (`/programs`), Trainers (`/trainers`), Membership (`/membership`), Facility (`/facility`), and Contact (`/contact`) with dark panel route transitions.
- **Kinetic Typography & Scroll Choreography**: Split 3D letter reveals (`Fraunces` + `Syne` + `Anton`), pinned word-by-word manifesto, horizontal pinned disciplines, velocity-reactive marquee, draggable 16-week before/after comparison, and scroll-filled giant footer wordmark.
- **Interactive Tools**: Built-in BMI & Training Track Calculator (`CM/KG` & `FT/LBS`) and interactive street map with zoom and light/dark view toggles.
- **Custom SVG Brand Identity**: Brushed-chrome horizontal, stacked, and icon SVG logos plus favicon.
- **Motion Loops via Remotion**: Pre-rendered H.264 `.mp4` hero and hover-play training reels bundled locally.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
├── assets/
│   ├── images/        # Compressed photography (JPG/PNG)
│   ├── logos/         # Horizontal, stacked, and icon SVG brand marks
│   └── videos/        # Remotion-rendered H.264 MP4 loops
├── components/        # Preloader, CustomCursor, Navigation, BMICalculator, RealisticMap, Footer, SmartMedia
├── data/              # Edit copy, programs, coaches, pricing, and asset mappings here
├── hooks/             # Lenis + GSAP ScrollTrigger synchronization
├── pages/             # HomePage, ProgramsPage, TrainersPage, MembershipPage, FacilityPage, ContactPage
└── styles/            # tokens.css, global.css, components.css, pages.css
```

## Deploying on Vercel

1. Push this repository to GitHub (`.gitignore` excludes `node_modules/`, `dist/`, and local source archives).
2. Import the repository at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects **Vite** (`npm run build` → `dist`).
3. [vercel.json](vercel.json) is included with SPA rewrite rules so direct visits and refreshes on all routes work cleanly.
