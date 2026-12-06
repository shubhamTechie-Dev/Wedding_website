# Shailesh weds Dhanashri

Wedding invitation website — Saturday, 12 December 2026, Shri Mallikarjun Temple Karyalay, Adi, Nipani.

**Live:** https://shubhamtechie-dev.github.io/Wedding_website/

Personal invite link for a guest: add `?to=Name`, e.g.
`https://shubhamtechie-dev.github.io/Wedding_website/?to=Rahul+Sharma`

## Run locally

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Deploy

Every push to `main` builds with Vite and deploys to GitHub Pages through `.github/workflows/deploy.yml`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

Event details live at the top of `src/main.js`.
