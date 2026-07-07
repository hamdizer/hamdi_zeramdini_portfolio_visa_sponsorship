# Hamdi Zeramdini — Portfolio (Next.js + TypeScript)

A single-page portfolio/relocation pitch site, built with Next.js 14 (App Router) and TypeScript.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for production

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        # root layout + metadata
  page.tsx           # full page content
  globals.css         # all site styles (ported from the original HTML/CSS)
  components/
    Reveal.tsx        # client component: scroll-reveal animation (IntersectionObserver)
```
