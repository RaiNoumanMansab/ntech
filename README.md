# NTech

- `frontend/` contains the Next.js website, its assets, and its npm scripts.
- `backend/` is reserved for the API and server code.

## Run the website locally

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm.cmd run build` and `npm.cmd run lint` from `frontend/`.

To enable the contact email button, set `NTECH_CONTACT_EMAIL` in `frontend/.env.local`.

## Production SEO

Set `SITE_URL` in the frontend hosting environment when changing the public domain. Use the HTTPS origin without a path. This origin is used for canonical links, social previews and the sitemap. The sitemap also includes published service, blog and project pages when the backend is reachable.
