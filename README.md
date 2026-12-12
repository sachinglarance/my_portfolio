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
Resume PDFs: `resumes/` holds both PDFs plus the HTML sources. The site serves the copies in `public/`: `SachinCharles_A_Resume.pdf` (ATS, used by the Download Resume button) and `SachinCharles_Resume.pdf` (designed). Sources: `resume-ats.html` → `SachinCharles_A_Resume.pdf`, `resume-modern.html` → `SachinCharles_Resume.pdf`. Regenerate with headless Chrome (`--headless --no-pdf-header-footer --print-to-pdf=…`) and copy the PDF to both folders.

## Deploy

Hosted on Vercel. The GitHub repo is connected to a Vercel project, so every push to `main` deploys to production and every other branch gets a preview URL. Build settings are in `vercel.json`.
