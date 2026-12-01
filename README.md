# Framyr — website

The static site for [Framyr](https://github.com/Romyr05/framyr), an
imperative DSL for constructing HTML from GUI components.

## Stack

- React 19 + Vite 8
- React Router 8 for page routing (`src/app/router.ts`)
- TypeScript (strict mode, checked with `tsc --noEmit`)
- Plain CSS (design tokens in `src/styles/global.css`, page styles in `src/styles/app.css`)
- No runtime dependencies beyond React and React Router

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

The site uses browser-based routing, so the host must rewrite unknown paths to
`index.html`. `public/_redirects` covers Netlify and Cloudflare Pages. On GitHub
Pages, publish a copy of `dist/index.html` as `dist/404.html` so deep links such
as `/docs` survive a refresh, and build with the project subpath so the router
basename matches the assets:

```bash
npx vite build --base=/framyr-site/
cp dist/index.html dist/404.html
```

When the site is served from a domain root, the default `./` base works as-is.

## Project layout

```
src/
  app/
    router.ts        route configuration (/ , /docs, /playground)
    SiteLayout.tsx   shared header, footer, and scroll handling
    main.tsx         application entry point
    pages/
      Home.tsx       landing page sections
      Docs.tsx       documentation page
      Playground.tsx browser playground backed by the WASM build
  blocks/            landing page sections (Hero, Overview, Features, ...)
  components/        reusable UI (Header, CodeCard, icons, ...)
  content/
    site.ts          site copy, navigation, examples, and constants
    docs.ts          documentation chapters (DOCS_CHAPTERS)
  framyr-wasm/       generated WASM interpreter used by the playground
  hooks/
    useReveal.ts     scroll-reveal behavior
  lib/
    highlight.ts     Framyr syntax highlighting
  styles/
    global.css       design tokens, fonts, and global reset
    app.css          section and page styles
  assets/
    framyr-logo.png  # source artwork used to produce the favicon
public/
  favicon.png   # square crop of the logo; also used as the header/footer mark
  mark.svg      # compact alternate brand mark
  _redirects    # SPA fallback for Netlify and Cloudflare Pages
```

## Adding a page

1. Create a component in `src/app/pages/` and export it as the default export.
2. Add an entry to `src/app/router.ts`, using `lazy` so the page stays in its own
   chunk:

```ts
{
  path: 'changelog',
  lazy: {
    Component: async () => (await import('./pages/Changelog')).default,
  },
}
```

3. Link to it with `Link` or `NavLink` from `react-router`, and add the destination
   to `NAV_LINKS` in `src/content/site.ts` if it belongs in the header.

## Content sources

Language details and examples are taken from the interpreter repository's
README and `examples/` directory. If the language changes, update `FEATURES`,
`TOUR`, and `EXAMPLES` in `src/content/site.ts`, and `DOCS_CHAPTERS` in
`src/content/docs.ts`. The site currently covers
functions and closures, `const`, string interpolation, the truthiness rule,
styling attributes and `stylesheet()`, and the native form/layout components.

## Credits

Built by [Renz Fredrick Banas](https://github.com/d3nzus) and
[John Romyr Lopez](https://github.com/romyr05) for CMSC 124.
