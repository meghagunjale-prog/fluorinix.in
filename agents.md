# AGENTS — Fluorinix Portfolio Architecture

## Project Type

Pure static site (HTML + CSS + JS). No framework, no build pipeline, no npm required. Deployed on Netlify as-is.

## Key Files

| File | Purpose |
|------|---------|
| `index.html` | Single-page shell — all sections are empty divs filled by `script.js` at runtime |
| `styles.css` | All styles, including responsive breakpoints and dark-mode CSS custom properties |
| `script.js` | All rendering logic, data loading, interactivity, and embedded `fallbackData` |
| `src/data/*.json` | Optional external content — loaded over HTTP; site falls back to embedded data |

## Architecture

`script.js` contains a single `fallbackData` object that mirrors the structure of all JSON files. On `DOMContentLoaded`, `loadData()` fetches each JSON file and merges results into `state.data`. If any fetch fails (e.g. `file://` protocol), the fallback is used instead.

Every section has a `render*()` function that writes HTML into a container element. `renderAll()` calls them all once after data loads.

## Sections and Their Render Functions

- `renderHero()` → `#home`
- `renderAbout()` → `#about` — includes collapsible founder story
- `renderSkills()` → `#skills`
- `renderPortfolio()` → `#portfolio`
- `renderExperience()` → `#experience`
- `renderEducation()` → `#education`
- `renderTestimonials()` → `#testimonials`
- `renderPricing()` → `#pricing`
- `renderResume()` → `#resume`
- `renderManager()` → `#studio` (JSON editor tool)
- `renderContact()` → `#contact`
- `renderFooter()` → `footer`

## Design System

Colors are CSS custom properties on `:root` and `:root.dark`. Key tokens:
- `--green: #00d95d` — primary accent
- `--blue: #0abdc6` — secondary accent
- `--panel` — glassmorphism backgrounds
- `--line` / `--soft-line` — borders

All interactive elements use `var(--green)` or `var(--blue)` for focus/hover states.

## Coding Conventions

- `escapeHtml()` must be applied to all user-controlled strings rendered into HTML
- `assetPath()` normalises asset paths (prepends `src/` prefix for relative paths)
- Scroll-reveal uses `.reveal` CSS class + `IntersectionObserver` (`observeReveals()`)
- `icon(className)` is a small helper that returns a Font Awesome `<i>` tag

## Adding Content

To add a new data type (e.g. pricing):
1. Add a key to `fallbackData` in `script.js`
2. Add the key to the `keys` array in `loadData()`
3. Write a `render*()` function and add it to `renderAll()`
4. Add the section container in `index.html`
5. Add nav links in both `.desktop-nav` and `.mobile-nav`

## Pricing Data Shape

```js
{
  name: string,
  tagline: string,
  price: string,       // e.g. "₹4,999"
  period: string,      // e.g. "one-time"
  highlight: boolean,  // true = featured card styling
  badge?: string,      // optional label e.g. "Most Popular"
  features: string[],
  cta: string          // button label
}
```
