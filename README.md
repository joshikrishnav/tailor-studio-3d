# Tailor Studio 3D — Beta

A browser-based suit customizer prototype built with React, Vite, Three.js and React Three Fiber.

## Run locally
```bash
npm install
npm run dev
```

## Beta features
- Interactive 3D garment mockup (drag to rotate; scroll to zoom)
- Jacket visibility toggle
- Jacket, shirt and trouser color palettes
- Editable design name
- Save configuration in browser local storage

## Beta limitations
This is a visual prototype, not a production tailoring measurement or ordering system. The mannequin uses procedural 3D primitives. Realistic garment models, fabric selection, measurement capture, accounts and order workflows are future milestones.

## Deployment
Import this repository into Vercel or another Vite-compatible host. Build command: `npm run build`; output directory: `dist`.
