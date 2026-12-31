# Skytopia

A small TypeScript monorepo with a React + Vite frontend, an Express + TypeScript API, shared
workspace code, and a Supabase schema. The frontend uses Tailwind CSS, Motion, MiniSearch, and
Supabase directly from the browser when environment variables are present.

## Requirements

- Node.js 22 or newer (the project was verified on Node 26)
- pnpm 12 (the root `package.json` pins the package manager)

## Project layout

```text
.
├── apps/
│   ├── web/                 React + Vite + TypeScript + Tailwind + Motion + MiniSearch
│   │   ├── src/
│   │   │   ├── components/  Layout, priority badge, todo card
│   │   │   ├── pages/       Home, MiniSearch demo, todo list, todo detail, 404
│   │   │   └── lib/         Supabase client setup
│   │   ├── .env.example     Vite Supabase variables (placeholders only)
│   │   └── vercel.json      Vite build settings and SPA rewrite
│   └── api/                 Express + TypeScript API
│       ├── src/             Health check, Supabase client, GET /api/todos
│       └── .env.example     API Supabase variables (placeholders only)
├── packages/
│   └── shared/              Todo types, fixtures, and Supabase row mapping
├── supabase/
│   └── migrations/          Todos table with RLS enabled and policies
├── eslint.config.js         Root ESLint flat config
├── tsconfig.base.json       Strict TypeScript base config
├── .prettierrc.json         Prettier config
└── package.json             Root scripts and workspace metadata
```

## Install and run locally

```bash
pnpm install
```

The app is designed to build and run without Supabase credentials. Without them, the frontend
uses local demo data and the API returns a clear `503` from `/api/todos`.

Optional Supabase configuration:

```bash
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
```

Edit those files with your Supabase project values (see below), then start both apps:

```bash
pnpm dev
```

- Web: http://localhost:5173
- API: http://localhost:4000

`pnpm dev` builds the shared package first, then runs the web dev server and the API watch mode
concurrently.

Useful scripts from the repository root:

```bash
pnpm build        # build shared, web, and API
pnpm lint         # ESLint across the workspace
pnpm typecheck    # TypeScript checks across the workspace
pnpm format       # Prettier write
pnpm format:check # Prettier check
```

## Environment variables

Environment files are intentionally not committed. `.env` and `.env.local` are ignored by git;
only `.env.example` files are committed.

### Frontend (`apps/web`)

| Variable                 | Required | Purpose                                                        |
| ------------------------ | -------- | -------------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | No       | Supabase project URL, e.g. `https://<project-ref>.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | No       | Supabase anonymous/publishable key                             |

Vite inlines `VITE_*` variables into the client bundle at build time. The anon key is designed to
be public, but it is still scoped by Supabase Row Level Security. Do not put the service role key
in the frontend.

If both variables are missing, the app prints a demo-mode notice on the home page and falls back
to built-in todo fixtures. If they are present, `/todos` reads from Supabase and falls back to demo
data if the request fails.

### API (`apps/api`)

| Variable                    | Required | Purpose                                                     |
| --------------------------- | -------- | ----------------------------------------------------------- |
| `SUPABASE_URL`              | No       | Supabase project URL                                        |
| `SUPABASE_SERVICE_ROLE_KEY` | No       | Supabase service role key (secret, server-only)             |
| `PORT`                      | No       | API port; defaults to `4000`                                |
| `CORS_ORIGIN`               | No       | Allowed browser origin; defaults to `http://localhost:5173` |

The service role key bypasses RLS and must never be sent to the browser or committed. The API's
`/api/todos` endpoint uses it server-side. `/api/health` reports whether Supabase is configured.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy the project URL and the two keys from Project Settings → API. Use the anon/publishable key
   for the frontend and the service role key for the API only.
3. Apply the migration.

Option A — Supabase dashboard SQL editor:

1. Open the SQL editor in your Supabase project.
2. Paste the contents of `supabase/migrations/20261231000000_create_todos.sql`.
3. Run it. This creates `public.todos`, enables Row Level Security, and adds policies.

Option B — Supabase CLI:

```bash
npm install -g supabase
supabase init
supabase link --project-ref <your-project-ref>
supabase db push
```

The migration is idempotent for table creation, indexes, and seed rows; policies are created
once, so run the migration once per project. The seed rows use fixed UUIDs, so re-running the
insert will not duplicate them.

The schema includes a public read policy for the demo (anon and authenticated can select), and
insert/update/delete policies for authenticated users. The API's service role bypasses RLS. For
private per-user data, add a `user_id` column and replace the broad read/write policies with
`auth.uid() = user_id` policies.

Verify the table with:

```sql
select id, title, priority, completed, created_at from public.todos order by created_at;
```

## How the pieces fit together

- `apps/web` uses `@supabase/supabase-js` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
  When configured, `/todos` reads the `todos` table and detail pages look up a row by id.
- `apps/api` uses the service role key server-side and exposes `GET /api/health` and
  `GET /api/todos`. It is optional for browsing the frontend but useful for server-side logic or
  webhooks.
- `packages/shared` exports the `Todo` and `DatabaseTodo` types, sample data, and the
  `toApiTodo` mapper so the web and API stay in sync.
- MiniSearch indexes the built-in catalog in the browser. The URL query string (`?q=...`) is the
  single source of truth for the search box.

## Vercel deployment

1. Push the repository to GitHub/GitLab/Bitbucket.
2. In Vercel, create a new project and import the repository.
3. Set **Root Directory** to `apps/web`.
4. Keep the Vite preset. The build command is `pnpm build` and the output directory is `dist`
   (defined in `apps/web/vercel.json`).
5. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel → Settings → Environment
   Variables for Production and Preview. Use the same values as your local `.env`.
6. Deploy. Open a deep URL such as `/search?q=motion` or `/todos/demo-1` directly; the SPA rewrite
   in `vercel.json` serves `index.html` and React Router resolves the route.

The API can be deployed separately (for example Render, Fly.io, or a Node host) with
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `CORS_ORIGIN` set. It is not required for the
frontend demo.

## Troubleshooting

- **`/api/todos` returns 503:** the API has no `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY`, or
  the API was started before the env file was loaded. Restart `pnpm dev`.
- **`/todos` shows demo data:** Supabase is not configured, the anon key is invalid, or RLS blocks
  the request. Check the browser network tab and the Supabase SQL editor policies.
- **Build fails after a fresh clone:** make sure `pnpm install` completed and that `packages/shared/dist`
  exists. The root `build` and `dev` scripts build it automatically.
- **pnpm blocks an esbuild postinstall:** run `pnpm approve-builds esbuild`, then
  `pnpm install`.
