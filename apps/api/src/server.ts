import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { toApiTodo, type DatabaseTodo } from '@skytopia/shared';
import { isSupabaseConfigured, supabase } from './supabase.js';

const port = Number(process.env.PORT ?? 4000);
const allowedOrigin = process.env.CORS_ORIGIN?.trim() || 'http://localhost:5173';

const app = express();

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({
    ok: true,
    supabase: isSupabaseConfigured,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/todos', async (_request, response) => {
  if (!supabase) {
    response.status(503).json({
      error:
        'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in apps/api/.env.',
    });
    return;
  }

  const { data, error } = await supabase
    .from('todos')
    .select('id,title,notes,priority,completed,created_at')
    .order('created_at', { ascending: true });

  if (error) {
    response.status(500).json({ error: error.message });
    return;
  }

  response.json((data ?? []).map((row) => toApiTodo(row as DatabaseTodo)));
});

app.use((_request, response) => {
  response.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
  if (!isSupabaseConfigured) {
    console.warn('Supabase credentials are missing; /api/todos will return 503.');
  }
});
