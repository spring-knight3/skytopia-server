import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { demoTodos, toApiTodo, type DatabaseTodo, type Todo } from '@skytopia/shared';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import PriorityBadge from '../components/PriorityBadge';

function TodoDetail({ id }: { id: string | undefined }) {
  const [todo, setTodo] = useState<Todo | null>(() =>
    id ? (demoTodos.find((item) => item.id === id) ?? null) : null,
  );
  const [loading, setLoading] = useState(Boolean(id) && isSupabaseConfigured);

  useEffect(() => {
    if (!supabase || !id) return;

    let active = true;

    void supabase
      .from('todos')
      .select('id,title,notes,priority,completed,created_at')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;

        if (!error && data) {
          setTodo(toApiTodo(data as DatabaseTodo));
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <p className="text-sm text-slate-600">Loading item…</p>;
  }

  if (!todo) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-lg font-semibold text-slate-900">Item not found</p>
        <p className="mt-2 text-sm text-slate-600">
          The item may have been removed, or the link is incomplete.
        </p>
        <Link
          to="/todos"
          className="mt-6 inline-flex rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Back to all todos
        </Link>
      </div>
    );
  }

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <Link
        to="/todos"
        className="text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
      >
        ← Back to all todos
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <PriorityBadge priority={todo.priority} />
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
          {todo.completed ? 'Completed' : 'Open'}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        {todo.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">{todo.description}</p>

      {todo.notes ? (
        <section className="mt-8 rounded-2xl bg-slate-50 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Notes
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
            {todo.notes}
          </p>
        </section>
      ) : null}

      <dl className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Created
          </dt>
          <dd className="mt-1 text-sm text-slate-800">
            {new Date(todo.createdAt).toLocaleDateString(undefined, {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">ID</dt>
          <dd className="mt-1 break-all font-mono text-xs text-slate-600">{todo.id}</dd>
        </div>
      </dl>

      {!isSupabaseConfigured ? (
        <p className="mt-8 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-900">
          Demo mode: this item comes from the built-in catalog. Add Supabase environment variables
          to read database rows instead.
        </p>
      ) : null}
    </article>
  );
}

export default function TodoDetailRoute() {
  const { id } = useParams<{ id: string }>();
  return <TodoDetail id={id} />;
}
