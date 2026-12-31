import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-16">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        This page is not here.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        The link may be mistyped, or the page may have moved. Try the home page or the search demo.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Go home
        </Link>
        <Link
          to="/search"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Search the catalog
        </Link>
      </div>
    </div>
  );
}
