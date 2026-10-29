# Eric Ayamba · People. Purpose. Possibility.

A responsive portfolio for Eric’s community service and education work, built with Next.js, React, TypeScript, MongoDB and Cloudinary. The public page is rendered on the server and cached; the private studio manages profile text, portrait, education, CV, initiatives and contact enquiries.

## Development

Use Node.js 22 LTS or newer.

```sh
npm ci
npm run db:bootstrap
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/admin. Sign in using the credentials in your local `.env`. Credentials are never printed or committed. The bootstrap creates Eric’s site document, indexes and a salted scrypt admin password hash. Re-running it preserves edited profile content and existing projects, adds missing researched initiatives, and synchronizes the configured admin account. The legacy owner’s database document is never read or modified.

## Environment

The following variables belong in `.env` locally and your hosting provider’s private environment settings in production:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-real-domain.example
MONGODB_URI=mongodb+srv://...
MONGODB_DB=eric_ayamba
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
AUTH_SECRET=...at-least-32-random-characters...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

Optional `MONGODB_DNS_SERVERS=1.1.1.1,8.8.8.8` configures the fallback resolvers if the system resolver refuses Atlas SRV lookups. Atlas must allow network access from the deployment environment. No credentials are shipped to the browser. Changes to the configured admin email/password take effect on the next login; matching credentials are stored as a salted hash in `admins`.

## Production

Deploy the `app` directory as a Next.js application on a Node-capable platform such as Vercel, with the environment values above. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain **before building** so canonical links, sitemap and social previews use the correct address. Production authentication cookies require HTTPS.

```sh
npm run db:bootstrap
npm run build
npm start
```

This repository requires a server runtime for login, uploads, the contact inbox and content management; it is not a static export. MongoDB and Cloudinary are external services. The contact form stores messages in the private admin inbox; it does not send email notifications. The current rate limiter is process-local; use a shared edge or database-backed limiter when scaling to multiple server instances.

## Verification

```sh
npx tsc --noEmit
npm run build
# With the production server running at localhost:3000:
npm run test:e2e
npm audit
```

Browser tests use installed Google Chrome (`channel: chrome`). They check responsive layouts, project filtering, source stories, auth protection, environment-based sign-in, profile persistence, project create/update/delete, sign-out, invalid contact submissions and SEO endpoints. Temporary project records are removed in a finally block. Tests use local environment credentials without embedding them in source, screenshots or traces.

## Content and images

Read [content provenance](docs/content-sources.md) before editing researched facts. Nine documented initiatives are included, with source links and historical dates. This is not a verified exhaustive lifetime project list. The degree discrepancy (IBA in the brief versus BSc Finance in public records) needs Eric’s confirmation. Add further education, work and projects through the studio once confirmed.

The supplied `public/images/profile.png` is preserved. Optimized WebP variants are used for the hero and face-centered loader. Public contact details are ayambaeric86@gmail.com and +254711567652, supplied by the owner. Upload photos to Cloudinary through the studio; uploaded originals retain their aspect ratio, while the public layout applies responsive cropping. Each photo/PDF is limited to 8 MB. Cloudinary account policies must permit PDF delivery for public CV downloads.

Accessibility includes keyboard navigation, visible focus, a skip link, semantic sections, mobile navigation and reduced-motion support. SEO includes person JSON-LD, canonical metadata, social preview artwork, robots rules and sitemap. Performance and SEO scores depend on the production host, domain and final content; no score is guaranteed.

See [verification results](docs/verification.md) for the browser checks and local Lighthouse scores.

The visual refresh adds persistent light/dark themes, the circular gradient portrait, compact project cards, and reduced-motion-aware scroll reveals. Static biography, education and journal sections render on the server. Set PLAYWRIGHT_BASE_URL when checking a server on a different port. The design test suite covers theme persistence, system preference, circular cropping, responsive widths and reduced motion.
