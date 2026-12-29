# Cyril Jacob — Portfolio

Personal portfolio: a portrait drawn in moving dots that turns into each project as you drag, with projects, a case study and resume that open in place, plus a live in-browser object-detection demo (YOLOv8n running FP32 vs INT8 on ONNX Runtime Web).

Live at **https://cj445.github.io**

## How it is put together

- `index.html`: the whole main page, plain HTML and JavaScript with no framework. The portrait dots are in `public/portrait-dots.json`.
- `demo/`: the live demo page, built with React 19, Tailwind CSS v4 and ONNX Runtime Web.
- `reports/satellite-sr/`: forwards the old case study address to the main page.
- `src/data/portfolio.ts`: facts used for `/agent.md`, a plain text copy of the portfolio made at build time.

The previous version of the site is kept on the `old-site` branch.

## Run locally

```bash
git clone https://github.com/CJ445/cj445.github.io.git
cd cj445.github.io
npm install
npm run dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |

## Inference Monitor

The demo runs entirely in the visitor's browser. The site is static (no backend): the page, two ONNX models (`public/models/`) and the WebAssembly runtime are downloaded once, and inference runs in a Web Worker on the visitor's device. Camera frames are never uploaded.

Model: Ultralytics YOLOv8n (AGPL-3.0), exported at 320×320. The INT8 variant is static QDQ quantization.

## Deployment

Pushes to `main` build with GitHub Actions and publish to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, Pages → Build and deployment → Source must be **GitHub Actions**.
