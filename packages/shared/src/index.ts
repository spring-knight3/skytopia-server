export const priorities = ['low', 'normal', 'high'] as const;

export type Priority = (typeof priorities)[number];

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  createdAt: string;
  notes?: string | null;
  completed?: boolean;
}

export interface DatabaseTodo {
  id: string;
  title: string;
  notes: string | null;
  priority: Priority;
  completed: boolean;
  created_at: string;
}

export function toApiTodo(row: DatabaseTodo): Todo {
  return {
    id: row.id,
    title: row.title,
    description: row.notes ?? '',
    priority: row.priority,
    createdAt: row.created_at,
    notes: row.notes,
    completed: row.completed,
  };
}

export const demoTodos: readonly Todo[] = [
  {
    id: 'demo-1',
    title: 'Design the home screen',
    description:
      'Sketch a calm, high-contrast layout with a clear primary action and a short onboarding path.',
    priority: 'high',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'demo-2',
    title: 'Wire up MiniSearch',
    description:
      'Index title, description, and priority so the demo catalog is searchable without a backend.',
    priority: 'normal',
    createdAt: '2026-12-02T14:30:00.000Z',
  },
  {
    id: 'demo-3',
    title: 'Add Supabase migrations',
    description:
      'Create the todos table, enable row-level security, and expose explicit policies for the demo.',
    priority: 'high',
    createdAt: '2026-12-03T09:15:00.000Z',
  },
  {
    id: 'demo-4',
    title: 'Polish the search experience',
    description: 'Show result counts, empty states, and keyboard-friendly links for every match.',
    priority: 'normal',
    createdAt: '2026-12-04T16:45:00.000Z',
  },
  {
    id: 'demo-5',
    title: 'Prepare the Vercel deployment',
    description:
      'Set the project root to apps/web, configure the SPA rewrite, and verify production env vars.',
    priority: 'normal',
    createdAt: '2026-12-05T11:20:00.000Z',
  },
  {
    id: 'demo-6',
    title: 'Document local setup',
    description:
      'Write down env vars, the Supabase migration, and the commands for running web and API together.',
    priority: 'low',
    createdAt: '2026-12-06T13:05:00.000Z',
  },
  {
    id: 'demo-7',
    title: 'Add API health check',
    description:
      'Expose /api/health and a service-role-backed /api/todos endpoint with clear 503 behavior.',
    priority: 'low',
    createdAt: '2026-12-07T08:40:00.000Z',
  },
  {
    id: 'demo-8',
    title: 'Review animations',
    description:
      'Keep motion subtle: short page transitions, hover states, and no animation on every click.',
    priority: 'low',
    createdAt: '2026-12-08T18:10:00.000Z',
  },
];
