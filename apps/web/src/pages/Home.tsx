import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { isSupabaseConfigured } from '../lib/supabase';

const features = [
  {
    title: 'MiniSearch',
    body: 'A small client-side index over the built-in catalog, with title boosts and fuzzy-friendly matching.',
  },
  {
    title: 'Motion',
    body: 'Short route transitions, hover lift, and restrained motion so the app feels responsive, not animated for its own sake.',
  },
  {
    title: 'Supabase',
    body: 'A typed client wired to VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, with a demo fallback.',
  },
  {
    title: 'Typed shared core',
    body: 'Todo types and fixtures live in packages/shared so the web app and API stay in sync.',
  },
];

export default function Home() {
  return (
    <div className="space-y-10 sm:space-y-14">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 p-7 text-white shadow-xl sm:p-12"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
          Monorepo demo
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
          A small full-stack app, built to be extended.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          This starter combines a Vite + React frontend, a typed Node API, shared workspace
          packages, and a Supabase schema. Explore the search demo, browse the todo catalog, and see
          how the pieces connect.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/search"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
          >
            Explore the search demo
          </Link>
          <Link
            to="/todos"
            className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/30 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
          >
            Browse todos
          </Link>
        </div>
      </motion.section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-2xl font-bold tracking-tight text-slate-900">
          What is inside
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="supabase-heading"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 id="supabase-heading" className="text-xl font-bold tracking-tight text-slate-900">
              Supabase status
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              {isSupabaseConfigured
                ? 'Environment variables were detected. The /todos page will try to read rows from Supabase and fall back to demo data if the request fails.'
                : 'No Supabase environment variables were detected. The app still runs in demo mode; copy apps/web/.env.example to apps/web/.env and add your project URL and anon key to enable live reads.'}
            </p>
          </div>
          <Link
            to="/todos"
            className="shrink-0 rounded-xl bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            Open todos
          </Link>
        </div>
      </section>

      <section aria-labelledby="shortcuts-heading">
        <h2 id="shortcuts-heading" className="text-2xl font-bold tracking-tight text-slate-900">
          Try a search
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { label: 'motion', q: 'motion' },
            { label: 'supabase', q: 'supabase' },
            { label: 'high priority', q: 'high priority' },
            { label: 'deployment', q: 'deployment' },
          ].map((shortcut) => (
            <Link
              key={shortcut.q}
              to={`/search?q=${encodeURIComponent(shortcut.q)}`}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              {shortcut.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
