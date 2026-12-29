<<<<<<< HEAD
# Khilan Kaneriya — AI & Machine Learning Portfolio

An editorial, asymmetrical grid-based personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Adding Your Portrait Photo

Panel 03 in the hero grid currently renders an intentional `KK` editorial monogram plate (no unrelated stock face and zero 404 console errors).

To display your own photograph:
1. Place your portrait photo at `public/images/khilan-portrait.jpg`
2. Open `src/data/profile.ts`
3. Update `portraitImage` from `null` to `'/images/khilan-portrait.jpg'`

## Editing Content

All personal information, project entries, and skill categories are cleanly separated:
- `src/data/profile.ts` — Personal info, bio, education, CodeAlpha internship highlights, contact links
- `src/data/projects.ts` — Project titles, descriptions, highlights, tech tags, GitHub URLs, image paths
- `src/data/skills.ts` — Categorized technical skills

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects Vite (`vercel.json` is pre-configured):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
=======
# Portfolio
>>>>>>> 888ed696414a3ac43809329503ca1b51606fde2a
