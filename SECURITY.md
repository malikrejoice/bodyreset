# BodyReset security checklist

## Current protections

- `.env` is excluded from Git; only `.env.example` is shareable.
- The Supabase publishable/anon key is safe to ship in the client only because every table is protected by Row Level Security.
- Profile and daily-log policies restrict reads, writes, and deletes to `auth.uid()`.
- Daily logs have database range checks for water, movement, and meals.
- Account logout clears the Supabase session and returns to the auth screen.
- Data export and deletion are explicit user actions with confirmation for deletion.

## Before production release

- Run `supabase/migrations/002_security_hardening.sql`.
- Confirm RLS is enabled on every new table and test with two separate accounts.
- Never place a Supabase service-role key in the app or EAS public environment.
- Turn on email confirmation, password-strength rules, and rate limits in Supabase Auth.
- Move sensitive offline health data from plain AsyncStorage to encrypted storage before collecting clinical or highly sensitive data.
- Add a privacy policy, data-retention policy, account-deletion process, and incident contact.
- Review EAS secrets and remove unused environment variables.
- Run dependency audits and fix high/critical issues before store submission.
