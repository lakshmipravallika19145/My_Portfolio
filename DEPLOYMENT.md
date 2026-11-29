# Deployment Guide — Lakshmi Pravallika Portfolio

This portfolio is a static **React + Vite + Tailwind CSS + Framer Motion** site located in the `portfolio/` folder. Because it uses root-relative asset paths (`/media/...` and `/Lakshmi_Pravallika_Kattamuri_Resume.pdf`), **Vercel** and **Netlify** work out of the box with zero path changes.

---

## 1. Pre-Deployment Checklist

Run a clean production build and test it locally inside `portfolio/`:

```powershell
cd c:\Users\klaks\Downloads\lakshmi-portfolio\portfolio
npm install
npm run build
npm run preview
```

Open the local preview URL (usually `http://localhost:4173`) and confirm:
- Splash intro finishes cleanly into the Hero section.
- Hero video (`/media/hero-intro.mp4`) plays **with sound** when clicking **Play / Play Intro**, and **Stop** resets it to `0:00`.
- **Download Resume** downloads `Lakshmi_Pravallika_Kattamuri_Resume.pdf`.
- About section hanging **SRM University-AP** ID card swings on scroll and drags smoothly with mouse and touch.
- All 5 project cards show screenshots and open the right GitHub links.
- **Beyond Code** pins and cycles through Chapters `01 / 07` to `07 / 07` on scroll.

> **Note on media size:** `public/media/hero-intro.mp4` is ~18 MB, which is well under GitHub's 100 MB file limit and works cleanly on Vercel and Netlify. A `.gitignore` file is already included so `node_modules/` and `dist/` are never pushed to Git.

---

## 2. Option A — Deploy on Vercel (Recommended)

Vercel gives you free HTTPS, global CDN caching for your video/images, and automatic redeployments whenever you push to GitHub.

### Step 1: Push `portfolio/` to GitHub

1. Create a new public (or private) repository on GitHub (for example: `lakshmi-portfolio`).
2. From `c:\Users\klaks\Downloads\lakshmi-portfolio\portfolio`, initialize Git and push:

```powershell
cd c:\Users\klaks\Downloads\lakshmi-portfolio\portfolio
git init
git add .
git commit -m "Initial portfolio deployment"
git branch -M main
git remote add origin https://github.com/lakshmipravallika19145/lakshmi-portfolio.git
git push -u origin main
```

### Step 2: Import into Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project** and import your `lakshmi-portfolio` repository.
3. Confirm these build settings (Vercel auto-detects Vite):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./` *(or `portfolio` if you pushed the parent folder instead)*
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Your live URL (e.g., `https://lakshmi-portfolio.vercel.app`) will be ready in ~1 minute.

### Alternative: One-Command Deploy via Vercel CLI

If you prefer deploying directly from your terminal without setting up GitHub first:

```powershell
cd c:\Users\klaks\Downloads\lakshmi-portfolio\portfolio
npx vercel
```

Follow the prompts (accept defaults for Vite), then publish to production:

```powershell
npx vercel --prod
```

---

## 3. Option B — Deploy on Netlify

### Method 1: Instant Drag-and-Drop (No Git Needed)

1. Run `npm run build` inside `portfolio/` to generate the `dist/` folder.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the `c:\Users\klaks\Downloads\lakshmi-portfolio\portfolio\dist` folder onto the page.
4. Netlify immediately publishes the site with a live HTTPS URL.

### Method 2: Auto-Deploy from GitHub

1. Push `portfolio/` to GitHub (same steps as Option A, Step 1).
2. In Netlify, click **Add new site → Import an existing project → GitHub**.
3. Select your repository and set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**.

---

## 4. Option C — Deploy on GitHub Pages

> **Important:** GitHub Pages hosts project sites under a subpath (`https://lakshmipravallika19145.github.io/<repo-name>/`). Root-relative paths like `/media/hero-intro.mp4` and `/Lakshmi_Pravallika_Kattamuri_Resume.pdf` only resolve at the domain root unless you use a custom domain or a user site named `lakshmipravallika19145.github.io`.

If you use the special root repository **`lakshmipravallika19145.github.io`**, all paths work without modification:
1. Push `portfolio/` to `https://github.com/lakshmipravallika19145/lakshmipravallika19145.github.io`.
2. In GitHub: **Settings → Pages → Source → GitHub Actions** and use the standard Vite static deployment workflow (building `npm ci && npm run build` and uploading `./dist`).

For any other repo name, **Vercel or Netlify (Options A & B)** is strongly recommended because the site lives at `/` with zero path changes.

---

## 5. Custom Domain (Optional)

On both Vercel (**Project → Settings → Domains**) and Netlify (**Site configuration → Domain management**):
1. Add your custom domain (e.g., `lakshmipravallika.dev`).
2. Add the DNS `A` / `CNAME` records shown by the provider in your domain registrar.
3. Free SSL/HTTPS certificates provision automatically.

---

## 6. Updating Your Live Site Later

Whenever you update resume PDFs, project screenshots, or text:

```powershell
cd c:\Users\klaks\Downloads\lakshmi-portfolio\portfolio
npm run build
git add .
git commit -m "Update portfolio content"
git push
```

Vercel and Netlify will automatically rebuild and redeploy your site within a minute.

---

## 7. Optional Cleanup Before Pushing

These legacy media files in `public/media/` are no longer referenced by the current components and can be deleted if you want a smaller repository and faster uploads:
- `public/media/about.mp4`
- `public/media/hero.mp4`
- `public/media/portrait.jpg`
- `public/media/portrait.png`
- `public/media/id-portrait.jpg`
- `public/media/safetyeye-ai.png`

Keep all actively used files:
- `public/Lakshmi_Pravallika_Kattamuri_Resume.pdf`
- `public/media/hero-intro.mp4`
- `public/media/hero-poster.jpg`
- `public/media/id-photo.jpg`
- `public/media/codebase-time-machine.jpg`
- `public/media/house-bidding.jpg`
- `public/media/ai-native-crm.png`
- `public/media/safetyeye-ai.jpg`
- `public/media/safepath.jpg`
