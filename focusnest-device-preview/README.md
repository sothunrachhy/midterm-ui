# FocusNest Device Preview Studio (Standalone Deployable)

Self-contained Phone & Tablet Device Previewer with the compiled FocusNest app bundled inside `./app/` — **no external dev server required**. Deploy this folder directly on its own to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

## Routes
- **`/`** — Interactive Phone & Tablet Device Preview Studio (8 Phones, 5 Tablets, Screen Gallery, Portrait/Landscape, `EN / ខ្មែរ`, Clean/Bezel frame)
- **`/app/`** — Full FocusNest Desktop & Mobile Web App

## Deploy On Its Own

### Vercel (CLI or GitHub)
```bash
cd focusnest-device-preview
npx vercel --prod
```
Or push this folder to its own GitHub repo and click **Import** in Vercel (zero build command needed — static root output).

### Netlify / Cloudflare Pages
Drag and drop the `focusnest-device-preview` folder directly into Netlify Drop or Cloudflare Pages.

## Run Locally
```bash
npm start
```
Then open **http://localhost:4444/**.
