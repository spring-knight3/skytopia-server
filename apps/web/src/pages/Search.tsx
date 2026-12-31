import { useMemo } from 'react';
import MiniSearch from 'minisearch';
import { Link, useSearchParams } from 'react-router-dom';
import { demoTodos, type Todo } from '@skytopia/shared';
import PriorityBadge from '../components/PriorityBadge';

const searchIndex = new MiniSearch<Todo>({
  fields: ['title', 'description', 'priority'],
  searchOptions: {
    boost: { title: 3, description: 1 },
  },
});

for (const todo of demoTodos) {
  searchIndex.add(todo);
}

const todosById = new Map(demoTodos.map((todo) => [todo.id, todo]));

export default function Search() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';

  const results = useMemo<Todo[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return demoTodos.slice(0, 6);
    return searchIndex
      .search(trimmed)
      .map((result) => todosById.get(result.id))
      .filter((todo): todo is Todo => todo !== null);
  }, [query]);

  const updateQuery = (next: string) => {
    const nextParams = new URLSearchParams(params);
    if (next) nextParams.set('q', next);
    else nextParams.delete('q');
    setParams(nextParams, { replace: true });
  };

  const trimmedQuery = query.trim();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-600">
          MiniSearch
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Search the catalog
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          A client-side index over eight sample items. Results are ranked with a boost on the title,
          so direct matches appear before broader mentions.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <label htmlFor="catalog-search" className="text-sm font-semibold text-slate-900">
          Search titles, descriptions, and priorities
        </label>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Try “supabase”, “motion”, or “high priority”"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
          <button
            type="button"
            onClick={() => updateQuery('')}
            className="shrink-0 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Clear
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>
            {trimmedQuery
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${trimmedQuery}”`
              : 'Showing six starter items. Type to search.'}
          </span>
          <span aria-hidden="true">·</span>
          <span>MiniSearch is running entirely in the browser.</span>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((todo) => (
            <Link
              key={todo.id}
              to={`/todos/${todo.id}`}
              className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold leading-snug tracking-tight text-slate-900">
                  {todo.title}
                </h2>
                <PriorityBadge priority={todo.priority} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{todo.description}</p>
              <p className="mt-4 text-xs font-medium text-indigo-600 group-hover:underline">
                Open item →
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-900">No matches found</p>
          <p className="mt-2 text-sm text-slate-600">
            Try a broader term like “todo”, “search”, or “deploy”.
          </p>
          <button
            type="button"
            onClick={() => updateQuery('')}
            className="mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Clear search
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {['motion', 'supabase', 'deployment', 'priority'].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => updateQuery(term)}
            className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-indigo-400 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
