# Framyr — website

The static marketing site for [Framyr](https://github.com/Romyr05/cmsc124-Interpreter), an
imperative DSL for constructing HTML from GUI components.

## Stack

- React 19 + Vite 8
- Plain CSS (design tokens in `src/styles/global.css`, page styles in `src/styles/app.css`)
- No runtime dependencies beyond React

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # writes static files to dist/
npm run preview   # serves the production build locally
```

`dist/` is a fully static bundle — deploy it to GitHub Pages, Netlify, Cloudflare
Pages, or any static host. Vite is configured with `base: './'`, so the build also
works from a subdirectory.

## Project layout

```
src/
  app/
    App.jsx          page composition
    main.jsx         application entry point
  blocks/            page sections (Hero, Overview, Features, ...)
  components/        reusable UI (Header, CodeCard, icons, ...)
  content/
    site.js          site copy, navigation, examples, and constants
  hooks/
    useReveal.js     scroll-reveal behavior
  lib/
    highlight.js     Framyr syntax highlighting
  styles/
    global.css       design tokens, fonts, and global reset
    app.css          section and component styles
  assets/
    framyr-logo.png  # source artwork used to produce the favicon
public/
  favicon.png   # square crop of the logo; also used as the header/footer mark
  mark.svg      # compact alternate brand mark
```

## Content sources

Language details and examples are taken from the interpreter repository's
README and `examples/` directory. If the language changes, update `TOUR` and
`EXAMPLES` in `src/content/site.js`.

## Credits

Built by [Renz Fredrick Banas](https://github.com/d3nzus) and
[John Romyr Lopez](https://github.com/romyr05) for CMSC 124.
