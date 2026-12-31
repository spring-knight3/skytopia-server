import { Link } from 'react-router-dom';
import type { Todo } from '@skytopia/shared';
import PriorityBadge from './PriorityBadge';

export default function TodoCard({ todo }: { todo: Todo }) {
  return (
    <Link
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
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span>
          {new Date(todo.createdAt).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
        <span className="font-medium text-indigo-600 group-hover:underline">Open todo →</span>
      </div>
    </Link>
  );
}
