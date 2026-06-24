# Fluorinix Portfolio

Premium animated static portfolio website for Fluorinix — a software development and digital solutions brand founded by Megha Ramchandra Gunjale.

## Stack

- HTML5, CSS3, Vanilla JavaScript
- Font Awesome 6 (CDN)
- JSON content files for easy updates (served from `src/data/`)
- No build step required — pure static site

## Features

- Futuristic "Universe of Code" animated background (canvas stars + constellations)
- Hero with typewriter title rotation and animated counters
- Collapsible Founder Story ("View More / View Less")
- Profile photo prompt when no photo is set
- Filterable portfolio with media-gallery modal
- Skills with progress bars and circular indicators
- Experience, Education, Testimonials, Resume sections
- **Pricing packages** (Starter, Business, E-Commerce, Maintenance) with WhatsApp CTA
- Dark / light mode toggle
- Contact form + WhatsApp, email, phone, maps
- Browser-based Portfolio Studio for editing/exporting JSON
- SEO metadata, Open Graph, robots.txt, sitemap.xml, structured data

## Running Locally

Open `index.html` directly in a browser (uses embedded fallback data) or serve with any static server:

```bash
npx serve .
```

The site reads from `src/data/*.json` when served over HTTP. Falls back to embedded data on `file://`.

## Content Files

- `src/data/profile.json` — brand, founder info, services, stats, journey
- `src/data/skills.json`
- `src/data/education.json`
- `src/data/projects.json`
- `src/data/experience.json`
- `src/data/certifications.json`
- `src/data/testimonials.json`
- `src/data/pricing.json` — service pricing packages

## Adding a Profile Photo

1. Place your image in `src/assets/images/profile/`
2. Update `founder.profilePhoto` in `src/data/profile.json` (e.g. `"assets/images/profile/megha.jpg"`)
3. Or use the Portfolio Studio on the live site to edit and export `profile.json`
