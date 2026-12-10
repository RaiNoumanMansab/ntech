# Soft Hill backend

Node.js 22+ and PostgreSQL. The backend renders the private admin panel with React JSX and serves the public projects API. The Next.js contact form sends enquiries through its own server-side route.

## Local setup

1. Run `npm ci` in `backend/`.
2. Set the following in `backend/.env`.

   ```dotenv
   DATABASE_URL=postgresql://user:encoded-password@host:5432/postgres
   DATABASE_CA_FILE=/path/to/supabase-server-ca.crt
   ADMIN_ORIGIN=http://localhost:4000
   HOST=localhost
   PORT=4000
   ADMIN_USERNAME=admin
   ENQUIRY_API_TOKEN=replace-with-a-random-server-secret
   ```

   For Supabase, use the session pooler connection string, percent-encode the password, and use the database CA certificate. The CA path can be omitted for local PostgreSQL.

3. Run `npm run migrate`, then `npm run admin:setup` once for the initial account. Save the generated credentials from `.env.admin-access` in a password manager.
4. Add `BACKEND_URL=http://localhost:4000` and the same `ENQUIRY_API_TOKEN` to `frontend/.env.local`. Keep both variables server-side.
5. Run `npm run dev` from both directories. Open `http://localhost:4000/admin`.

## Admin workflows

- **Enquiries** lists contact messages. Open a message to view the enquiry and change its status to New, In progress or Closed.
- **Projects** lets you create and edit drafts. Select **Publish on the website** to show a project publicly. Clearing the checkbox returns it to draft. Published projects replace the demo gallery, which is the fallback when no projects are published. Allow up to a few minutes for cached pages to refresh.

`GET /api/health` checks database readiness. `GET /api/projects` and `GET /api/projects/:slug` serve published records. `POST /api/enquiries` requires the frontend server's bearer token.

For deployment, set `ADMIN_ORIGIN` to the exact public HTTPS origin and supply production secrets through the host environment. The admin session cookie uses Secure on HTTPS origins. See the [Supabase PostgreSQL TLS setup](https://supabase.com/docs/guides/database/psql).
# Website content

Services, blog articles, and public contact details are stored in PostgreSQL and served at `/api/services`, `/api/blogs`, and `/api/contact`. Migration `005_site_content.sql` seeds the existing entries. Set `BACKEND_URL` in the frontend server environment to point to this backend.

Use the Services, Blogs, and Contact Us tabs in `/admin` to create, view, edit, publish, or delete entries and manage public contact details. Service and blog entries display in creation order. Keep existing slugs to preserve detail page URLs. Frontend requests read the latest published content from the backend.

Team profiles, projects and blog articles accept JPG, PNG or WebP uploads up to 5 MB through their admin forms. Images are normalized to WebP in PostgreSQL and served publicly only while the associated entry is published. Team photos use a square crop. Project and blog covers retain the uploaded aspect ratio in storage.
