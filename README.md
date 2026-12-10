# Owlytical - Coming Soon

A responsive, frontend-only landing page for Owlytical, a future ERP, CRM, and core business systems platform. Built with vanilla JavaScript and Vite.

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

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. No backend or environment variables are needed.

## Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com) with GitHub and select **Add New → Project**.
2. Import `Owlytical/Main-web-app-owlytical` and select the `main` production branch.
3. Set the project build settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `.`
   - **Install Command:** `npm install` (or leave the default)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Do not use `npm run dev` as the build command. Select **Deploy**.

Vercel deploys future pushes to `main` automatically.

## Connect `owlytical.in` through Hostinger

1. In Vercel, open the project **Settings → Domains** and add both `owlytical.in` and `www.owlytical.in`.
2. Vercel will show the DNS records required for this project. In Hostinger hPanel, open **Domains → owlytical.in → DNS / Nameservers** (or **DNS records**) and enter the exact records Vercel displays.
3. Replace conflicting website records for `@` and `www` with Vercel's values. Keep mail-related MX and TXT records.
4. Wait for Vercel to verify the domain and issue HTTPS. Choose `owlytical.in` as the primary domain if desired.

DNS changes can take time to propagate. If Hostinger's DNS page does not control the domain's active nameservers, edit records at the provider those nameservers point to.

## Project structure

```text
.
├── index.html
├── public/
│   └── images/
│       └── owlytical-mark.png
├── src/
│   ├── main.js
│   └── style.css
├── vite.config.js
├── package.json
└── README.md
```
