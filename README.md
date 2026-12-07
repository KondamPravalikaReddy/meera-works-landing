# Meera Works — Responsive React Landing Page

A mobile-first, single-page marketing website built with React 18, Vite 5 and Tailwind CSS 3. The page follows the supplied Meera Works desktop and mobile design references and uses the approved copy in `src/content.json`.

## Features
- Semantic `header`, `nav`, `main`, `section`, `article` and `footer` structure
- Separate Header, Hero, Features and Footer functional components
- Responsive desktop navigation and keyboard-operable mobile menu
- Feature cards rendered from content data to avoid repeated markup
- Supplied SVG logo and workspace illustration with descriptive alternative text
- Fluid CSS Grid/Flexbox layouts and visible keyboard focus styles
- No external trackers, fonts or runtime image dependencies

## Requirements
- Node.js 22 LTS (per supplied setup guide)
- npm

## Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build and preview
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`.

## Dependencies
`React: 18.3.1
React DOM: 18.3.1
Vite: 8.4.1
@vitejs/plugin-react: 6.3.1
Tailwind CSS: 3.4.17
PostCSS: 8.5.34
Autoprefixer: 10.4.20`

## Project structure
```text
public/assets/       Supplied SVG brand artwork
src/App.jsx          Header, Hero, Features and Footer components
src/content.json     Approved marketing copy and feature data
src/styles.css       Tailwind directives and responsive page styles
```

## QA
See `docs/TEST_MATRIX.csv`. Fill in observed results and evidence only after running each check in the target browser/device sizes. Design references are included in `docs/` for comparison.
