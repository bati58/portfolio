# Bati Jano | Developer portfolio

The portfolio runs on Next.js App Router, React, TypeScript, Lucide, and CSS. Instrument Sans is served locally. Original screenshots, social links, portrait, and résumé are included. The eight project slugs from the previous site are unchanged.

## Local setup

Use Node.js 22 or 24 and npm. Run these commands from the folder containing package.json.

```sh
npm ci
npx prisma generate
npm run dev
```

Open http://localhost:3000. You can run the whole portfolio without a database. In that mode the contact form prepares a draft in the visitor’s email app, where they must send it themselves. It does not store or submit the message to a server.

## Editing

- Edit the introduction, education, and services in src/app/page.tsx.
- Change email, profiles, skills, and section labels in src/lib/profile.ts.
- Edit projects, screenshots, descriptions, and links in src/lib/projects.ts. The featured list sets the order on the homepage. The archive includes all entries.
- Replace public/profile.png and public/resume.pdf in place. Keep sensitive files out of public.
- Edit the color variables and layout in src/app/globals.css. The contour drawing is public/contours.svg. Font licensing is in public/fonts/OFL.txt.

The Folio demo and the public GitHub links for eShop, USMS, and PharmaFlow returned 404 during the upgrade. They are commented out in src/lib/projects.ts. Restore each after confirming that it opens for a signed-out visitor. Check Figma prototype sharing and the LinkedIn profile in a signed-out browser before launch.

## Routes

- / contains the introduction, work, design, skills, education, and contact sections.
- /projects shows a filterable archive. Each /projects/[slug] route has a gallery with next, previous, zoom, and keyboard controls.
- /robots.txt and /sitemap.xml use NEXT_PUBLIC_SITE_URL. The fallback is https://bati-portfolio.vercel.app. Set the variable before building on another domain.
- POST /api/contact validates messages with Zod, stores them in PostgreSQL, and attempts a notification via Resend.
- GET /api/admin/contact lists recent submissions. POST /api/admin/contact/[id]/retry retries a notification. Both require an Authorization header containing Bearer and the server-side ADMIN_API_TOKEN.

## Enabling direct form submission

Keep any existing Vercel environment settings. No live credentials are included in the ZIP. If configuring a new deployment, copy .env.example to .env for local use or set these values through your host's environment settings.

1. Provide DATABASE_URL for the intended PostgreSQL database. The form chooses its mode at build time, so rebuild after changing the variable.
2. Apply the existing migration to a new database with `npx prisma migrate deploy`. For existing databases check migration status first. Never reset a database to install this update.
3. Set EMAIL_API_KEY to a Resend API key, CONTACT_FROM_EMAIL to a verified sender, and CONTACT_TO_EMAIL to the inbox that should receive messages. Messages are saved before notification delivery. Pending and failed notifications can be reviewed using the admin API.
4. Set ADMIN_API_TOKEN to a private random value to enable admin access. Keep it outside the public frontend. CONTACT_RATE_LIMIT defaults to five requests per IP per hour and applies per server instance.
5. Verify that the selected deployment environment has the same configuration. Test the contact flow in a staging environment before directing public traffic to it.

## Verification and deployment

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The build runs Prisma generation first. Vercel can use the standard Next.js preset. Use a Node-compatible deployment for the API routes. A plain static export does not support the database-backed contact form. The source archive excludes node_modules, .next, local environment files, and Git history.
