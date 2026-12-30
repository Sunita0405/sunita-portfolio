# Sunita Yadav — Portfolio Website

A fast, zero-build personal portfolio website built with vanilla HTML, CSS, and JavaScript—ready to deploy directly to **GitHub Pages**.

## Live URL (after publishing)

If you name the repository `Sunita0405.github.io`, your portfolio will be live at:

`https://sunita0405.github.io`

If you name it `portfolio` (or another name), it will be live at:

`https://sunita0405.github.io/portfolio/`

## Deploy to GitHub Pages (2 minutes)

### Option A: Using GitHub web UI (no command line needed)
1. Create a new **public** repository on GitHub named **`Sunita0405.github.io`** (under your `@Sunita0405` account).
2. Click **Add file → Upload files**, and upload everything inside this folder (`index.html`, `styles.css`, `script.js`, `resume.pdf`, `.nojekyll`, and the `assets/` folder).
3. Click **Commit changes**.
4. Open **Settings → Pages**: under **Build and deployment**, confirm Source is **Deploy from a branch**, Branch is **`main`** / **`(root)`**, and click **Save**.
5. Wait ~1 minute and visit `https://sunita0405.github.io`!

### Option B: Using Git CLI
```bash
git init -b main
git add .
git commit -m "Initial portfolio site"
git remote add origin https://github.com/Sunita0405/Sunita0405.github.io.git
git push -u origin main
```

## Optional customizations
- Update the `githubUrl` links in `script.js` and `index.html` to point directly to your individual `CareerCompass`, `Udaan AI`, and `SafeCircle` repositories once they are public.
- Replace `resume.pdf` anytime with a newer version keeping the same filename so the Download Resume button stays up to date.
- Update the `og:url` meta tag in `index.html` if you deploy under a custom domain or subpath.

## Files
- `index.html` — Semantic page structure & SEO/Open Graph tags
- `styles.css` — Warm editorial design system with light/dark mode
- `script.js` — Theme persistence, project filter, case-study modal, copy-email toast, scroll reveals
- `assets/` — Custom artwork for CareerCompass, Udaan AI, and SafeCircle
- `resume.pdf` — Downloadable copy of resume
- `.nojekyll` — Disables Jekyll processing on GitHub Pages
