# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static portfolio website for student developer 이수열 (Lee Suyeol). No build tooling, no framework, no package manager — pure HTML/CSS/JS served directly from the file system.

## Development

Open in browser directly or via a local static server:

```bash
python3 -m http.server 8080
# or
npx serve .
```

There are no build steps, tests, or linters.

## Architecture

Three files make up the entire site:

- `index.html` — single-page document with four anchor-linked sections: `#hero`, `#about`, `#projects`, `#contact`
- `css/styles.css` — all styles, including design tokens, layout, components, and responsive breakpoints
- `js/main.js` — all interactivity, wrapped in a single IIFE

### CSS conventions

Design tokens are CSS custom properties defined in `:root` at the top of `styles.css` (colors, fonts, radii, shadows, transitions). All components use these tokens — do not hardcode values that already have a token.

Class naming follows BEM: `block__element--modifier`. For example: `project-card__thumb`, `btn--primary`, `nav__link--active`.

Responsive breakpoints:
- `≤1024px`: projects grid drops from 3 → 2 columns
- `≤900px`: hero/about/contact grids collapse to 1 column
- `≤768px`: mobile nav activates (hamburger toggle, fullscreen overlay)

### JS conventions

The entire script is one IIFE (`js/main.js`). Key behaviors:
- Header gains `header--scrolled` (frosted-glass) when `scrollY > 40`
- Active nav link (`nav__link--active`) is tracked by scroll position against section `offsetTop`
- Mobile nav state is toggled via `nav--open` on `#nav` and `aria-expanded` on the toggle button; `body.nav-open` disables scroll
- Contact form validates client-side only (no backend); on success it resets the form and unhides `#formSuccess`. The form never actually submits anywhere.

### Adding a project card

Copy an existing `<article class="project-card">` block in the `#projects` section of `index.html`. The grid layout handles placement automatically.
