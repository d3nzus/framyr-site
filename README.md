# Framyr — website

The static site for [Framyr](https://github.com/Romyr05/framyr), an
imperative DSL for constructing HTML from GUI components.

## Stack

- React 19 + Vite 8
- TypeScript (strict mode, checked with `tsc --noEmit`)
- Plain CSS (design tokens in `src/styles/global.css`, page styles in `src/styles/app.css`)
- No runtime dependencies beyond React

## Development

```bash
npm install
npm run dev
npm run typecheck # type-checks the project without emitting files
```

## Build

```bash
npm run build     # type-checks, then writes static files to dist/
npm run preview   # serves the production build locally
```

`dist/` is a fully static bundle — deploy it to GitHub Pages, Netlify, Cloudflare
Pages, or any static host. Vite is configured with `base: './'`, so the build also
works from a subdirectory.

## Project layout

```
src/
  app/
    App.tsx          page composition
    main.tsx         application entry point
  blocks/            page sections (Hero, Overview, Features, ...)
  components/        reusable UI (Header, CodeCard, icons, ...)
  content/
    site.ts          site copy, navigation, examples, and constants
  hooks/
    useReveal.ts     scroll-reveal behavior
  lib/
    highlight.ts     Framyr syntax highlighting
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
README and `examples/` directory. If the language changes, update `FEATURES`,
`TOUR`, and `EXAMPLES` in `src/content/site.ts`. The site currently covers
functions and closures, `const`, string interpolation, the truthiness rule,
styling attributes and `stylesheet()`, and the native form/layout components.

## Credits

Built by [Renz Fredrick Banas](https://github.com/d3nzus) and
[John Romyr Lopez](https://github.com/romyr05) for CMSC 124.
