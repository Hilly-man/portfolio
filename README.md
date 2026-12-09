# Hilkiah Edem — Portfolio

Personal portfolio for Hilkiah Edem, Software Engineer & Project Manager.

Built with **Next.js 16 (App Router, Cache Components)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lucide**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
```

## Editing content

All content lives in `src/data/`. Components never need to change to update the site.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, roles, location, **email & social links**, availability badge, SEO text |
| `projects.ts` | Project inventory, filters, statuses and case-study pages (`/projects/[slug]`) |
| `journey.ts` | Journey timeline milestones (add `period` only for real dates) |
| `experience.ts` | Experience & recognition (add `period` / `url` when ready) |
| `skills.ts` | Technical capability groups and engineering principles |
| `experiments.ts` | "Not everything ships. Everything teaches." entries |
| `articles.ts` | Writing. Set `status: "Published"`, `publishedAt` and a Markdown `body` to publish |

### Things to fill in

- **Contact details:** `profile.ts` → `email`, `social.github`, `social.linkedin`, `social.x`.
  Unset links are hidden everywhere (hero, contact, footer, JSON-LD), so there are no dead buttons.
- **Availability badge:** `profile.availability.enabled` (off by default, so it is only shown when true).
- **Project links:** add `githubUrl` / `liveUrl` to a project only when a public link exists.
- **Screenshots:** add `image: { src: "/images/projects/x.png", alt: "…" }` to a project to replace its generated cover art.
- **Review copy:** the `decisions`, `lessons` (projects.ts) and reflections (experiments.ts) are drafts written from each project's technical focus. Rewrite them in your own words.

## Environment

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL`: your production domain (canonical URLs, OG, sitemap).
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (and optionally `CONTACT_FROM_EMAIL`): enables the contact form.
  Without them, the form validates input and then tells visitors honestly that it isn't connected yet.

## Structure

```
src/
  app/                 routes, metadata, sitemap, robots, OG images, /api/contact
  components/
    layout/            Navbar, Footer, Providers
    sections/          Home page sections
    projects/          ProjectCard, ProjectFilter, ProjectDetails, ProjectVisual
    ui/                Buttons, headings, theme toggle, icons, monogram…
  data/                ← all editable content
  lib/                 utilities, contact validation, structured data, OG renderer
  types/               shared TypeScript types
public/images/         portrait, avatar and OG portrait
assets/source/         original portrait (not served)
```

The portrait crops in `public/images` and `src/app/icon.png` / `apple-icon.png` were generated from `assets/source/hilkiah-edem-original.png`.
