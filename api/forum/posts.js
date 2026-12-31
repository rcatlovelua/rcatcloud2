import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const limit = Math.min(Math.max(Number.parseInt(req.query?.limit, 10) || 30, 1), 100);
    const { data, error } = await supabase
      .from('rcatcloud_forum_posts')
      .select('id,title,body,category,author,created_at')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return res.status(200).json({ posts: data ?? [] });
  } catch (error) {
    console.error('Forum feed error:', error);
    return res.status(500).json({ error: 'Не удалось загрузить публикации.' });
  }
}
