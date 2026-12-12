# SachinCharles A · Portfolio

Personal portfolio: Flutter Developer. Built with React + Vite.

**Live:** https://sachinglarance.vercel.app

## Run locally

```bash
npm install
npm run dev
```

## Edit content

All resume content (skills, experience, projects) lives in `src/data.js`.
Profile photo: `public/profile.jpg`.
Resume: `resumes/resume-ats.html` is the source of `SachinCharles_A_Resume.pdf`. Regenerate it with headless Chrome (`--headless --no-pdf-header-footer --print-to-pdf=…`) and copy the PDF to `resumes/` and `public/` (the site serves the `public/` copy for the Download Resume buttons).

## Deploy

Hosted on Vercel. The GitHub repo is connected to a Vercel project, so every push to `main` deploys to production and every other branch gets a preview URL. Build settings are in `vercel.json`.
