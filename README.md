# Meera Works — Responsive React Landing Page

A mobile-first, single-page marketing website built with React 18, Vite 8 and responsive CSS3. The page follows the supplied Meera Works desktop and mobile design references and uses the approved copy in `src/content.json`.

## Features

- Semantic `header`, `nav`, `main`, `section`, `article` and `footer` structure
- Component-based architecture with Header, Hero, Features and Footer components
- Responsive desktop navigation and keyboard-operable mobile menu
- Feature cards rendered from content data to avoid repeated markup
- Supplied SVG logo and workspace illustration with descriptive alternative text
- Fluid CSS Grid and Flexbox layouts
- Responsive mobile-first styling and visible keyboard focus styles
- No external trackers, fonts or runtime image dependencies

## Technology Stack

- React: 18.3.1
- React DOM: 18.3.1
- Vite: 8.4.1
- JavaScript (ES Modules)
- HTML5
- CSS3
- Tailwind CSS: 3.4.17 (configured)
- PostCSS: 8.5.34
- Autoprefixer: 10.4.20

The page primarily uses custom CSS classes for its styling.

## Requirements

- Node.js 22.x
- npm

## Installation

Clone the repository and navigate to the project directory.

Install dependencies:

```bash
npm install
```

## Development Server

Start the local development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## Production Build

Generate the production build:

```bash
npm run build
```

The production output is generated in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
meera-works-landing/
├── public/
│   └── assets/
│       ├── logo.svg
│       └── workspace.svg
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── content.json
│   ├── main.jsx
│   └── styles.css
├── docs/
│   └── TEST_MATRIX.csv
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Quality Assurance

Refer to `docs/TEST_MATRIX.csv` for the testing checklist.

Record observed results and evidence only after performing each test in the target browser and viewport sizes.

Desktop and mobile design reference screenshots are included in the `docs/` directory.

## Build and Security Verification

- Production build: Successful
- Dependency audit: 0 vulnerabilities reported at the time of verification

## Project Status

Responsive React landing page developed according to the supplied Meera Works design references and project requirements.