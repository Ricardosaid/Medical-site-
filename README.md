# Wellness & Care — Next.js Static Site

A one-page static website inspired by the referenced Wix wellness template. Built with **Next.js (App Router)**, designed so each section has **image on the left** and **centered text on the right**, and a sticky navbar with **smooth scroll**.

## 1) Prerequisites
- Node.js 20+ (recommended)
- Git
- A GitHub account
- A Netlify account

## 2) Run locally
```bash
# Install deps
npm install

# Start dev server
npm run dev
# -> http://localhost:3000
```

## 3) Project structure
```
next-static-wellness-site/
├─ app/
│  ├─ globals.css
│  ├─ layout.js
│  └─ page.js
├─ public/
│  ├─ favicon.ico
│  └─ images/
│     ├─ home.jpg
│     ├─ background.jpg
│     ├─ services.jpg
│     └─ contact.jpg
├─ .gitignore
├─ netlify.toml
├─ next.config.js
└─ package.json
```

### Notes
- `output: 'export'` and `images.unoptimized: true` in `next.config.js` ensure the app **exports to plain static HTML** inside `out/`.
- Each `<section>` has `scroll-margin-top` to avoid being hidden under the sticky nav on anchor jump.
- Replace images in `public/images/` with your real assets at any time.

## 4) Build a static export
```bash
npm run build
# Output goes to: ./out
```

## 5) Initialize Git & push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: static wellness site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 6) Deploy on Netlify
**Option A: Connect Git**
1. In Netlify, click **Add new site → Import an existing project**.
2. Choose GitHub and select your repository.
3. **Build command**: `npm run build`
4. **Publish directory**: `out`
5. (Optional) Set environment variable `NODE_VERSION = 20`.
6. Deploy.

**Option B: Drag & drop**
1. Locally run `npm run build` to generate `out/`.
2. Zip the `out/` folder and drag it into **Netlify → Sites → Deploys → Upload a folder**.

## 7) Customize
- Update nav labels and sections in `app/page.js` (ids must match: `home`, `background`, `services`, `contact`).
- Tweak colors, spacing, and responsive behavior in `app/globals.css`.
- Replace placeholder contact info with your own in the CONTACT section.

## 8) Smooth scroll & layout requirements (checked)
- Navbar links: **HOME, BACKGROUND, SERVICES, CONTACT** → anchor to sections with smooth scroll.
- Each section: **image left** (fills the pane) and **text right**, centered.
- Static site: configured via `output: 'export'` (no server needed).
- Netlify-ready via `netlify.toml`.

---

**Enjoy!**
