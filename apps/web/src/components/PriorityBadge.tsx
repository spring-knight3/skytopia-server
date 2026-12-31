import type { Priority } from '@skytopia/shared';

const priorityStyles: Record<Priority, string> = {
  high: 'bg-rose-50 text-rose-700 ring-rose-200',
  normal: 'bg-amber-50 text-amber-800 ring-amber-200',
  low: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${priorityStyles[priority]}`}
    >
      {priority}
    </span>
  );
}
