# Roggers Anguzu Portfolio

A fast, responsive portfolio and private content studio built with Next.js, TypeScript, MongoDB, and Cloudinary.

## Project organization

```text
src/
├── app/
│   ├── admin/                 # Protected login and content studio
│   ├── api/
│   │   ├── admin/             # Profile, project, and image endpoints
│   │   └── auth/              # Signed session login/logout
│   ├── manifest.ts            # Installable web-app metadata
│   ├── opengraph-image.tsx    # Generated social preview
│   ├── robots.ts              # Search-engine rules
│   ├── sitemap.ts             # Search-engine sitemap
│   ├── globals.css            # Design system, animations, responsive UI
│   ├── layout.tsx             # Global SEO metadata
│   └── page.tsx               # Public portfolio page
├── components/
│   ├── portfolio.tsx          # Public interactive experience
│   ├── admin-dashboard.tsx    # Editable content and projects
│   ├── admin-login.tsx        # Secure login screen
│   └── icons.tsx              # Lightweight SVG icon system
└── lib/
    ├── auth.ts                # HTTP-only signed sessions
    ├── db.ts                  # Cached MongoDB connection
    ├── defaults.ts            # Starter portfolio content
    ├── site-data.ts           # MongoDB content repository
    └── types.ts               # Shared content models
```

## Environment setup

The local `.env` has already been created and is excluded from Git. Add these service values:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_BACKGROUND_MUSIC_URL=https://your-licensed-audio-source.example/track.mp3
MONGODB_URI=mongodb+srv://...
MONGODB_DB=roggers_portfolio
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
AUTH_SECRET=...
```

- Create the MongoDB connection string in MongoDB Atlas under **Connect → Drivers**.
- Copy Cloudinary credentials from **Cloudinary Console → Settings → API Keys**.
- Use a long random `AUTH_SECRET` in production.
- Update `NEXT_PUBLIC_SITE_URL` after the production domain is known.
- `NEXT_PUBLIC_BACKGROUND_MUSIC_URL` is optional. Use only a licensed HTTPS audio source. Without it, the original built-in island-country ambience plays.

## Run locally

```bash
npm run dev
```

Open `http://localhost:3000` for the portfolio and `http://localhost:3000/admin` for the private content studio.

## Content behavior

- Starter content is displayed immediately, even before MongoDB is configured.
- The first successful save in the admin studio creates the MongoDB site document.
- Project screenshots are securely uploaded through the server to Cloudinary.
- Every new project requires a dedicated cover image uploaded to Cloudinary after its live URL is entered.
- Newly published projects are appended to the bottom of the selected-work grid.
- The first visit uses light mode; dark mode is remembered only after the visitor selects it.
- The interactive code studio includes payment, AI-assistant, and polymorphism examples.
- Manrope and JetBrains Mono are bundled locally for consistent typography without third-party font requests.
- `Ctrl+K` or `Cmd+K` opens the keyboard command palette for navigation, contact, theme switching, and admin access.
- The selected-work grid includes live category filters and result counts.
- Admin pages and API routes are excluded from search indexing.

## Quality checks

```bash
npm run lint
npm run build
```
