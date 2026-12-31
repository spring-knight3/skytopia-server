import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { demoTodos, toApiTodo, type DatabaseTodo, type Todo } from '@skytopia/shared';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import TodoCard from '../components/TodoCard';

type LoadSource = 'demo' | 'supabase' | 'error';

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([...demoTodos]);
  const [source, setSource] = useState<LoadSource>(isSupabaseConfigured ? 'supabase' : 'demo');
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) return;

    let active = true;

    void supabase
      .from('todos')
      .select('id,title,notes,priority,completed,created_at')
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!active) return;

        if (error) {
          setTodos([...demoTodos]);
          setSource('error');
        } else {
          setTodos((data ?? []).map((row) => toApiTodo(row as DatabaseTodo)));
          setSource('supabase');
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const sourceLabel =
    source === 'supabase' ? 'Supabase' : source === 'error' ? 'Demo fallback' : 'Demo data';

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-600">Todos</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            A small, live todo list
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            When Supabase is configured, this page reads the public demo rows from the database.
            Otherwise it falls back to the same fixtures used by the search page.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-200">
          {sourceLabel}
        </span>
      </div>

      {source === 'error' ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Could not load Supabase rows. Showing demo data instead. Check your environment variables
          and the row-level security policies.
        </div>
      ) : null}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2" aria-live="polite">
          <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      ) : todos.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-slate-900">No todos yet</p>
          <p className="mt-2 text-sm text-slate-600">
            Add rows through the Supabase dashboard or the API, then refresh this page.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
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
