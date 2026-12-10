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

## Publish on GitHub Pages

This repository is configured to build and deploy with GitHub Actions. The workflow runs on every push to `main`.

1. Push the project to the GitHub repository:

   ```bash
   git add .
   git commit -m "Build Owlytical coming soon landing page"
   git push origin main
   ```

2. On GitHub, open the repository and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish successfully.
5. Visit `https://owlytical.github.io/Main-web-app-owlytical/`.

The workflow builds the Vite site into `dist/` and publishes it. The Vite configuration automatically uses the repository's name as the Pages base path, so images and scripts work from the project URL. Future pushes to `main` deploy automatically.

## Project structure

```text
.
├── index.html
├── .github/
│   └── workflows/
│       └── deploy.yml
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
