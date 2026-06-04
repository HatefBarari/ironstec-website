<div align="center">

# IRONSTEC | آیرونستک

**Engineering showcase for industrial steel structures, halls, and material-handling equipment**

[![Code1Sprint](https://img.shields.io/badge/Built%20by-Code1Sprint-D9A441?style=flat-square)](https://code1sprint.vercel.app/)

</div>

![IRONSTEC — main website view](Screenshots/IRONSTEC-1.png)

---

## About the project

**IRONSTEC (آیرونستک)** is a modern single-page application (SPA) that presents an industrial company specializing in steel structures, industrial halls, overhead cranes, and completed projects. The UI is in Persian with RTL layout, optimized to communicate brand credibility, technical services, and the collaboration workflow for industrial clients.

Built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS 4**, and **Three.js** for 3D backgrounds and interactive showcases.

---

## Features and highlights

| Section | Description |
|---------|-------------|
| **Interactive hero** | Industrial background with 3D truss animation (Three.js) and engineering copy |
| **Trust bar** | Key metrics in a glassmorphism strip to reinforce brand credibility |
| **Services (Bento grid)** | Industrial halls, overhead cranes, heavy steel, pipe racks, and industrial coating |
| **Digital simulator** | 3D showcase with standards and quality-control details |
| **About the company** | Brand story plus animated stat counters |
| **Portfolio** | Masonry gallery of delivered projects |
| **Why IRONSTEC?** | Vertical timeline of competencies and competitive advantages |
| **FAQ** | Accordion for warranty, materials, and logistics |
| **Execution process** | Timeline from consultation to delivery |
| **Testimonials** | Auto-scrolling client quotes |
| **Contact CTA** | Banner with project contact details |
| **Full footer** | Links, contact info, social links, and credit to [Code1Sprint](https://code1sprint.vercel.app/) |

### Technical advantages

- **Fast dev and builds** with Vite and HMR
- **Type-safe** with TypeScript
- **Responsive design** for mobile, tablet, and desktop
- **Smooth animations** with Motion (Framer Motion)
- **Consistent icons** via Lucide React
- **Modular structure** — each section in its own component (`src/components/`)
- **Dark industrial theme** with brand gold `#D9A441`

---

## Prerequisites

- [Node.js](https://nodejs.org/) **18** or newer (LTS recommended)
- npm (bundled with Node.js)

---

## How to run

### 1. Clone or download the project

```bash
git clone <repository-url>
cd ironstec
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables (optional)

Copy the example file and fill in values if needed:

```bash
cp .env.example .env.local
```

Variables in `.env.example` are mainly for Google AI Studio deployment. For local development you usually **do not need an API key** — the app runs without it.

### 4. Start the dev server

```bash
npm run dev
```

The app is available at:

- **Local:** [http://localhost:3000](http://localhost:3000)
- **Network:** `http://0.0.0.0:3000` (reachable from other devices on the same network)

### 5. Other commands

| Command | Purpose |
|---------|---------|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | TypeScript check without emit |
| `npm run clean` | Remove `dist/` and `server.js` |

---

## Project structure

```
ironstec/
├── Screenshots/          # Project screenshots
├── src/
│   ├── components/       # Page sections (Hero, Services, Footer, ...)
│   ├── assets/images/    # Content images
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── package.json
└── LICENSE               # Usage license — Code1Sprint permission required
```

---

## License and usage

This repository is released under a **proprietary Code1Sprint license**. Use, copying, distribution, or derivative works are **not allowed without written permission** from [Code1Sprint](https://code1sprint.vercel.app/).

See [LICENSE](LICENSE) for full terms.

---

## Developer

Design and development: **[Code1Sprint](https://code1sprint.vercel.app/)**

---

## Screenshots

<p align="center">
  <img src="Screenshots/IRONSTEC-2.png" alt="IRONSTEC — view 2" width="48%" />
  <img src="Screenshots/IRONSTEC-3.png" alt="IRONSTEC — view 3" width="48%" />
</p>

<p align="center">
  <img src="Screenshots/IRONSTEC-4.png" alt="IRONSTEC — view 4" width="96%" />
</p>
