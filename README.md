# One-Page Portfolio (Updated)

This is a React + Vite + Tailwind CSS one-page portfolio.

## What's changed
- Replaced the three **Projects** images with local files in `/public`:
  - `/smartvision.jpg`
  - `/chatsense.jpg`
  - `/predictify.jpg`
- Removed the portrait image from the **About** section as requested and adjusted the layout to a single column.

## How to run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## File structure (important bits)

```
one-page-portfolio/
  public/
    favicon.svg
    smartvision.jpg
    chatsense.jpg
    predictify.jpg
  src/
    components/
      About.jsx      # hero/about section (portrait removed)
      Projects.jsx   # images point to /public
```

Enjoy! ✨
