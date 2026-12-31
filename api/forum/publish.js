import { createClient } from '@supabase/supabase-js';
import { timingSafeEqual } from 'node:crypto';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const expected = process.env.LARP23;
  if (!expected) {
    return res.status(503).json({ error: 'Публикация пока не настроена на сервере.' });
  }

  const supplied = req.headers['x-forum-password'] || req.body?.password || '';
  if (!safeEqual(supplied, expected)) {
    return res.status(401).json({ error: 'Неверный пароль.' });
  }

  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  const category = typeof req.body?.category === 'string' ? req.body.category.trim() : 'Общее';

  if (!title || title.length > 180) {
    return res.status(400).json({ error: 'Заголовок должен содержать от 1 до 180 символов.' });
  }
  if (!body || body.length > 20000) {
    return res.status(400).json({ error: 'Текст должен содержать от 1 до 20 000 символов.' });
  }
  if (!category || category.length > 40) {
    return res.status(400).json({ error: 'Категория должна содержать от 1 до 40 символов.' });
  }

  try {
    const { data, error } = await supabase
      .from('rcatcloud_forum_posts')
      .insert({ title, body, category, author: 'wondayss' })
      .select('id,title,body,category,author,created_at')
      .single();

    if (error) throw error;
    return res.status(201).json({ post: data });
  } catch (error) {
    console.error('Forum publish error:', error);
    return res.status(500).json({ error: 'Не удалось опубликовать пост.' });
  }
}
