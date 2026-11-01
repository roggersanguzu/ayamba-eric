# Vercel deployment

This Git repository contains the Next.js app at its root, even though the local checkout directory is named `app`.

- Repository: `roggersanguzu/ayamba-eric`
- Production branch: `main`
- Root Directory: repository root (leave empty), not `app`
- Framework: Next.js
- Build and install commands and output are declared in `vercel.json`.

Set the following in the Vercel project's **Production** environment using the matching private values from your local `.env`:

- `MONGODB_URI`
- `MONGODB_DB`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `AUTH_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

`NEXT_PUBLIC_SITE_URL` is optional on Vercel: the app uses the production domain exposed by Vercel when no real domain is configured. Set it explicitly when using a custom domain. A local `localhost` value is ignored for canonical metadata on Vercel when a deployment domain is available.

After changing environment values, redeploy. Atlas network access must permit the Vercel runtime. Never commit `.env` or place these secrets in `vercel.json`.

Verify the actual assigned deployment domain, HTTP 200 for `/`, the sitemap and social metadata, plus admin sign-in and a test save. A successful GitHub deployment status alone does not verify runtime behavior.


Git commits must use an email associated with the GitHub account `roggersanguzu`. This repository uses `anguzuroggers111@gmail.com`, which GitHub resolves to that account. Do not substitute the Vercel login email unless it is also verified on the same GitHub account. The GitHub account must also have deployment access through the Vercel owner's Login Connections. A successful push alone does not prove Vercel accepted the author or deployed the commit.

For release verification, compare `git rev-parse HEAD` with the `revision` returned by `https://www.ericayamba.com/api/release`. Native Vercel Git deployments expose the exact commit SHA through this endpoint. The endpoint is uncached and contains no credentials. Check the GitHub Vercel status, the Vercel production target, and the custom domain together before reporting success.
