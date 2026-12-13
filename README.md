# OWLytical - React, Node.js & AI Agents

A responsive marketing site for OWLytical's CRM, customized ERP, and AI agents. The frontend uses React and Vite, with reusable page components and content data; an Express server serves the production build and provides an API health check. The demo request form validates the visitor's details and opens their email app; it does not submit to a backend.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

1. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   cd YOUR-REPOSITORY
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite frontend and Express API server together:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`). The Express health endpoint is available at `http://localhost:3001/api/health`.

## Build and preview

```bash
npm run build
npm start
```

`npm start` serves the production build from `dist/` on port `3001` by default. Set the `PORT` environment variable to use another port. To preview through Vite instead, run:

```bash
npm run preview
```

Vite writes the production site to `dist/`. The demo request form remains frontend-only and does not submit data to the Express server.

Keep source images, fonts, and videos under `public/assets/`. Vite copies them into the root `dist/` folder during the build; do not put generated build output inside `public/` or commit `dist/`. The video used by the page must be stored directly in Git, not Git LFS: static deployments can otherwise serve the LFS pointer text instead of playable video. The build checks for this failure. For larger media, use a video CDN or streaming host.

## Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com) with GitHub and select **Add New → Project**.
2. Import `Owlytical/Main-web-app-owlytical` and select the `main` production branch.
3. Set the project build settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `.`
   - **Install Command:** `npm install` (or leave the default)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. This Vercel configuration deploys the React frontend as a static site; the Express server is not started by this configuration. To run Express in production, deploy to a Node.js host with `npm run build` as the build command and `npm start` as the start command.
5. Do not use `npm run dev` as the build command. Select **Deploy**.

Vercel deploys future pushes to `main` automatically.

## Connect `owlytical.in` through Hostinger

1. In Vercel, open the project **Settings → Domains** and add both `owlytical.in` and `www.owlytical.in`.
2. Vercel will show the DNS records required for this project. In Hostinger hPanel, open **Domains → owlytical.in → DNS / Nameservers** (or **DNS records**) and enter the exact records Vercel displays.
3. Replace conflicting website records for `@` and `www` with Vercel's values. Keep mail-related MX and TXT records.
4. Wait for Vercel to verify the domain and issue HTTPS. The page canonical URL and sitemap use `https://owlytical.in/`; set that as the primary domain, or update those URLs if you prefer `www`.

DNS changes can take time to propagate. If Hostinger's DNS page does not control the domain's active nameservers, edit records at the provider those nameservers point to.

## Help search engines find the site

The site includes a canonical URL, structured data, `robots.txt`, and an XML sitemap. After `https://owlytical.in/` is live:

1. If using the URL-prefix property `https://owlytical.in/`, the provided verification file is in `public/`. After deploying, check that `https://owlytical.in/google9bcadd519a425d45.html` displays its verification text, then click **Verify** in Search Console. Keep the file deployed.
2. Alternatively, add `owlytical.in` as a **Domain property** in [Google Search Console](https://search.google.com/search-console/) and verify it with Google's TXT record in Hostinger DNS. Keep existing mail records.
3. In Search Console, submit `https://owlytical.in/sitemap.xml` under **Sitemaps**.
4. Use **URL Inspection** for `https://owlytical.in/` and select **Request indexing**.

Indexing and ranking take time and aren't guaranteed; no SEO change can promise the first result. Publish useful, original product details as they become available and link to the site from Owlytical's official profiles.

## Project structure

```text
.
├── index.html
├── server/
│   └── index.js          # Express static server and API health route
├── public/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── img/
│   │   └── video/
│   ├── google9bcadd519a425d45.html
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/       # Reusable page sections and interactions
│   ├── data/             # Marketing copy and repeated content
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── site.webmanifest
├── vite.config.js
├── package.json
└── README.md
```
