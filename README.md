# Istvan Biczyk’s portfolio

A Next.js App Router site for client enquiries and employment opportunities. React, TypeScript and Tailwind CSS render the home page. The Node contact route uses Resend.

## Local setup

Use Node 24 LTS and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The page works without credentials. For local mail testing use a private .env.local in this folder with RESEND_API_KEY, CONTACT_FROM_EMAIL (verified sender) and CONTACT_TO_EMAIL (controlled test recipient). Never commit values or use NEXT_PUBLIC_ for these keys. Configured submissions can send real email. The automated tests mock network calls.

## Checks

```sh
npm run lint
npm run build
npx tsc --noEmit
npm test
npm audit
npm audit --omit=dev
```

Run the checks serially because the build regenerates .next. Use npm start after the build to preview locally. Check the CV, section anchors, projects and mobile menu, then verify the form with mocked responses. See [audit](docs/modernisation-audit.md) and [release checks](docs/modernisation-roadmap.md).

## Editing

- Update profile and project data in src/data/contents.ts. Only add a webapp link when it matches the project. Store screenshots under public/images/projects.
- Edit service copy in src/components/Services.tsx. Preserve existing anchor IDs when moving sections in src/app/page.tsx.
- Keep the preferred origin consistent in layout, robots and sitemap under src/app.
- Keep server validation in src/app/api/contact/route.ts in sync with form limits and tests/contact.test.mjs.
