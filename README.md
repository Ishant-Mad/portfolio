# ishant.dev — Ishant Madaan's portfolio ☕

Next.js 15 · Tailwind CSS · Framer Motion · cmdk · next-themes. Static export.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build → ./out
```
Requires Node 20+ (see `.nvmrc`).

## Edit content
- **All text/data:** `content/profile.ts` (experience, projects + architecture diagrams, skills, achievements, socials)
- **Memes:** `content/memes.ts`
- **Colors:** CSS variables at the top of `app/globals.css` (light `:root`, dark `.dark`)
- **Photo / resume:** replace `public/me.jpeg` or `public/Ishant_Madaan_Resume.pdf` (keep the same names)

## Push to GitHub (on the other device)
1. Unzip `ishant-portfolio.zip`, `cd ishant-portfolio`
2. `npm install` then `npm run dev` to check it works
3. Create an **empty** repo on github.com (no README / .gitignore), then:
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy on Vercel
1. vercel.com → **Add New… → Project** → import the GitHub repo
2. Framework is auto-detected as **Next.js** — keep the defaults → **Deploy**
3. Every `git push` to `main` redeploys automatically.

Optional: after you know your final URL, add `metadataBase: new URL("https://your-domain")` to `metadata` in `app/layout.tsx` so link previews show your photo.

## Easter eggs
Press **Ctrl/⌘ + K** → try `sudo hire ishant`, `rm -rf /`, `chai`. Open DevTools for a surprise.
