# Personal Website — Design

**Date:** 2026-05-08
**Owner:** Bilguun Tuvshindelger

## Goal

A single-page, static personal site that presents a curated list of projects in a minimalist, typographic style. Dark mode only. Deployable to Vercel.

## Audience & Tone

Recruiters, collaborators, and curious visitors. Quiet, calm, confident. No marketing language, no animations, no images.

## Content

### Identity
- **Name:** Bilguun Tuvshindelger
- **Title:** Software Engineer
- **Location:** Mongolia
- **Bio:** "Software Developer | Building Scalable Products."

### Projects (curated, in this order)

| # | Name | Description | Link |
|---|------|-------------|------|
| 1 | Tuslay | AI agent platform for Mongolia | https://www.tuslay.mn |
| 2 | Parrow | Language learning app | — (no link yet) |
| 3 | Tumen Travel | Travel booking platform | https://www.tumentravel.com/ |
| 4 | Horse Racing | Digital take on the Mongolian ankle bone horse racing game | — |
| 5 | SubLingo | Subtitle translation tool for video content | — |
| 6 | Lime | Real-time voice and video communication platform | https://lime.mn/ |
| 7 | Callpro Teams | Teams-style meeting and collaboration app | https://www.callpro.mn/service/teams |

### Elsewhere
- GitHub: https://github.com/blgn94
- LinkedIn: https://www.linkedin.com/in/bilguun-tuvshindelger-5795b4230/
- Email: bilguun.bb94@gmail.com

## Visual Design

### Layout
- Single centered column, max-width ~640px
- Generous vertical padding (top ~96px, bottom ~96px)
- Left-aligned, single page, no nav, no footer chrome
- Same layout on mobile, narrower horizontal padding

### Color
- Background: `#0a0a0a`
- Primary text: `#ededed`
- Secondary text: `#888888`
- Hover: underline only (no color shift)

### Typography
- Inter from Google Fonts (or system sans fallback)
- Name: ~28–32px, regular
- Section labels ("Projects", "Elsewhere"): small, uppercase, tracked, dim
- Project name: ~17px, primary; description: ~15px, dim
- Body line-height ~1.6

### Page structure (top → bottom)

```
Bilguun Tuvshindelger
Software Engineer · Mongolia

Software Developer | Building Scalable Products.

PROJECTS
Tuslay ↗
AI agent platform for Mongolia

Parrow
Language learning app

… (rest of list) …

ELSEWHERE
GitHub ↗
LinkedIn ↗
Email
```

### Interaction
- Project name is a link only when it has a URL; arrow `↗` shown only on external links
- Hover: thin underline appears under the link text
- Email link uses `mailto:`
- No animations, no JS-driven effects

## Tech

- Vite + React + TypeScript
- Tailwind CSS for styling (dark-only — no toggle, no `dark:` variants needed)
- Single `App.tsx` rendering from a typed `projects` data array
- Static build via `vite build`
- Deploy: `vercel deploy --prod` (auto-detected as Vite)

## Files

```
personal-website/
├── docs/specs/2026-05-08-personal-website-design.md
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── vercel.json            # optional, only if needed
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── data.ts            # projects + links data
│   └── index.css          # tailwind + base styles
└── public/
    └── (favicon if added later)
```

## Out of Scope

- Backend / API
- CMS or markdown loader
- Light mode toggle
- Per-project detail pages
- Analytics
- Blog
- Animations / motion

## Success Criteria

- Loads in under 1s on a cold Vercel deploy
- Lighthouse Performance ≥ 95, Accessibility ≥ 95
- Renders identically on mobile and desktop, no horizontal scroll
- All external project links open and resolve
- HTML is semantic (`main`, `section`, `h1`, `h2`, `ul`/`li`)
