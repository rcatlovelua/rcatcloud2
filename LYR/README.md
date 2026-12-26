# LYR Studio

LYR is a word/line lyric synchronization studio inside Wondayss.

## Features
- Manual line and character timing; press-and-hold records a segment's start/end.
- TXT, LRC and JSON project import/export.
- Free no-key music metadata/preview search through Apple's iTunes Search API.
- YouTube, Spotify and SoundCloud embeds (embed playback is not time-synchronized).
- Supabase Auth + Storage + Postgres public track library.
- Local editing works even when Supabase is not configured.

## Local setup
1. Add Vercel environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
2. Deploy to Vercel. The API route `/api/lyr/config` exposes only the publishable key, which is designed for browser use. Never put a Supabase secret/service-role key in the browser or commit it.
3. Apply `supabase.sql` to the connected Supabase project.
4. Open `/LYR/`.

## Music provider
Apple's iTunes Search API is used without an API key. It returns catalog metadata and preview URLs where available; preview playback is not a full-track stream. For full tracks, use a user's own uploaded audio or a supported embed. Respect each provider's terms.

## Uploads
Users sign up/sign in with Supabase Auth. Audio files are uploaded to the public `lyr-tracks` Storage bucket under their own user-id folder. RLS restricts uploads and metadata changes to the owner; public tracks can be read by everyone.

## Environment
See `.env.example`. Do not commit real credentials.
