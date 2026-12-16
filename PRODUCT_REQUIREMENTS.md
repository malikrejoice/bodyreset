# BodyReset Product Requirements

## Product goal

BodyReset helps people build sustainable wellness habits through gentle movement, balanced meals, hydration, progress tracking, and supportive reminders.

## Primary users

- Beginners who want simple daily guidance.
- Busy adults who need short, achievable routines.
- Users who want private progress tracking without pressure.

## Core promise

Every day, the user can quickly log movement, meals, water, and progress, then receive a calm and useful next step.

## Required core experience

1. Users can continue locally without an account.
2. First launch offers account creation/sign-in or local mode.
3. Users can later create an account from Profile.
4. Authenticated users can sync profile and daily logs securely.
5. Users can record water, meals, and workouts in under one minute.
6. Users can view daily, weekly, and monthly progress.
7. Users can enable or disable daily reminders.
8. Users can export or delete their daily progress.
9. The app remains usable when offline.
10. The interface is responsive, accessible, and consistent with BodyReset branding.

## Safety and privacy

- BodyReset provides general wellness support, not medical advice.
- Users are told to stop if exercise causes pain.
- Supabase Row Level Security isolates each user’s data.
- No service-role or secret Supabase key is shipped in the app.
- Users control reminders, exports, and deletion of daily logs.

## Release acceptance criteria

- TypeScript validation passes.
- Android preview build completes.
- Login, logout, local mode, and password reset are tested.
- RLS is tested with two separate accounts.
- Notifications are tested on a real Android device.
- High and critical dependency vulnerabilities are reviewed.
- Privacy policy and store metadata are ready before public release.
