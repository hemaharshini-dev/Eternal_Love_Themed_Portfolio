# Hema Harshini Pydimarri Portfolio

A recruiter-focused, statically exported Next.js + TypeScript portfolio. No database, API keys or backend services needed.

Demo: https://hema-dev.vercel.app/

## Local preview

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For a production build and type check:

```bash
npm run lint
npm run build
```

The static website is exported to `out/`. Serve it from a local HTTP server, rather than opening the HTML files directly.

## Deploy on Vercel

Use the Vercel account you own. Import this repository as a Next.js project; leave the default framework settings and build command (`npm run build`). The static export is configured in next.config.ts. No environment variables are required. Alternatively use the Vercel CLI from this project directory: `npx vercel`, then `npx vercel --prod` when the preview is approved.

Review the résumé and all public contact details before production. The bundled résumé is a copy of the supplied master resume with its phone number redacted. Email and profile links are visible. No original private DOCX or resume source file is included.

## Edit content

- `app/data.ts`: project case studies, experience, skills and achievements.
- `app/page.tsx`: homepage hero and key stats.
- `app/components.tsx`: navigation, sections and contact.
- `app/globals.css`: responsive visual system, light and dark themes.
- `public/hero.png`: original AI-generated peach blossom landscape.
- `public/Hema_Harshini_Resume.pdf`: public-facing downloadable resume.

Metrics were transcribed from the supplied documents rather than independently benchmarked. Project links are provided from those documents; review them and confirm public visibility before publishing.

## Version 2 — Spring Dawn / Moonlit Blossom

- Original day and night landscape assets in public/hero.png and public/hero-night.png.
- Theme switch persists the choice and changes the entire site palette.
- The flower button toggles the cursor trail and ambient hero petals; the preference is saved.
- Cursor trails are mouse-only, use capped lightweight particles, and respect reduced-motion preferences.
- Profile highlights link to experience, projects, LeetCode and education. LeetCode rating and percentile reflect the supplied screenshot.
- Name stays on one line at wide desktop widths and wraps naturally on narrower displays.

## Final revision — credentials and contributions

Experience appears before Projects in both the homepage and navigation. The Experience and Achievements sections have certificate previews with public-copy links; the LeetCode achievement links to the profile. Open-source contributions link to Pybe PR #177 and the supplied Algorithms fork commit (not represented as an upstream merged PR).

The public certificate copies exclude the S&P employee ID and the IIT Ropar signing/credential identifiers and additional scorecard pages. The AptPath certificate was compressed. The original private source files are not included. Review public-sharing permissions for all certificates before deploying.



