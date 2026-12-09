# Yuvaraj C — Animated Portfolio

A responsive React + Vite portfolio with scroll reveals, animated gradient orbs, a typewriter hero, hover interactions and a mobile navigation menu.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing — personalize these details

Open `src/App.jsx` and update:
- GitHub URL (`yuvarajc2025aiml-lab` is used as a starter handle based on the information available).
- LinkedIn URL — replace the placeholder with your exact profile URL.
- Email address — replace `your.email@example.com`.
- Project repository links and descriptions as needed.

Add your profile picture:
1. Put your image in `public/profile.jpg`.
2. In `src/App.jsx`, replace the `YC` avatar text with `<img src="/profile.jpg" alt="Yuvaraj C" />`.
3. The CSS already includes an `.avatar-image` style you can use.

## Build for deployment

```bash
npm run build
npm run preview
```

The production-ready site is generated in `dist/`. You can deploy that folder to Vercel, Netlify or GitHub Pages.

## Notes

- The content is prefilled using details previously shared. Verify academic year, CGPA, project status, links and contact details before publishing.
- No backend is included; the contact section opens the visitor's email app using a `mailto:` link.
- Animations respect `prefers-reduced-motion`.
