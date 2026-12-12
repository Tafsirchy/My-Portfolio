# Tafsir Chowdhury — Personal Portfolio

A modern, minimalist developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS**, and **Framer Motion** — showcasing projects, work experience, education, skills, and direct contact channels.

Live URL: [https://tafsirchy.vercel.app](https://tafsirchy.vercel.app)

---

## Architecture & Highlights

- **Bento Minimalist Design System**: Warm Alabaster (`#FAF9F6`) & Midnight Ink (`#0F1117`) light/dark themes with Electric Indigo (`#4F46E5`) and Warm Terracotta (`#E06D53`) accents.
- **Floating Bottom Dock (`src/components/Dock.jsx`)**: Responsive touch-friendly dock on mobile with macOS-style Framer Motion spring magnification on desktop, theme toggle, and scroll-to-top button.
- **Homepage Showcase (`src/app/page.jsx`)**: Hero, About, Work Experience, Education & Certifications, Skills & Technologies, **4 Featured Projects**, and Contact CTA.
- **Dedicated Pages**:
  - `/projects` — Full showcase of all 9 engineering case studies.
  - `/projects/[slug]` — Statically generated (SSG) case study pages with JSON-LD `SoftwareApplication` schema, architecture challenges, and roadmaps.
  - `/contact` — Direct contact channels (Email, WhatsApp, Socials) and EmailJS contact form.
- **SEO Ready**: Dynamic `sitemap.xml`, `robots.txt`, OpenGraph metadata, and Schema.org `Person` & `SoftwareApplication` structured data.

---

## Tech Stack

- **Framework:** Next.js 16.4 (App Router, Turbopack) + React 19
- **Styling:** Tailwind CSS 3.4 + Dark Mode (`class`)
- **Animations:** Framer Motion
- **Icons:** Lucide React & React Icons
- **Contact Form:** `@emailjs/browser`

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables (`.env`)**
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Lint & build**
   ```bash
   npm run lint
   npm run build
   ```
