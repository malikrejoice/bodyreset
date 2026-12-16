# Supabase backend setup

Phase 8 includes a user-owned `profiles` table and daily wellness logs protected by Row Level Security. No credentials are stored in the repository.

1. Create a free Supabase project.
2. Run `supabase/migrations/001_bodyreset.sql` in the SQL Editor.
3. Copy `.env.example` to `.env` and set the project URL and anon key.
4. Restart Expo after changing environment variables.

The app remains usable without configuration; `lib/supabase.ts` returns `null` until both public variables exist. Never place a Supabase service-role key in the mobile app.
