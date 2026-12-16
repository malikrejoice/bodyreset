# BodyReset release verification

## Local checks

```powershell
npm.cmd run validate
npx expo start
```

In Expo Go, verify onboarding, registration, all five tabs, profile editing, diet, workout, progress, and the reminder toggle. Test both a narrow Android phone and a larger screen.

## Android APK

Install EAS CLI if needed, sign in, and run:

```powershell
npm install -g eas-cli
eas login
npm run build:android
```

Open the completed build link on the Android phone to download and install the APK. This uses Expo's cloud build service and does not require Android Studio or an emulator.

## Smoke-test checklist

- [ ] App opens without a crash.
- [ ] First-launch save-progress prompt appears.
- [ ] Continue without account opens Home.
- [ ] Create account / Sign in opens authentication.
- [ ] Invalid email and weak password show validation.
- [ ] Password reset request shows a result.
- [ ] Logout returns to authentication.
- [ ] Profile details save locally.
- [ ] Authenticated profile details sync to Supabase.
- [ ] Water logging updates the Home card.
- [ ] Meal completion updates Diet progress.
- [ ] Workout completion updates the movement streak.
- [ ] Progress switches between 7 and 30 days.
- [ ] Custom meal persists after restart.
- [ ] Custom workout persists after restart.
- [ ] Profile photo can be selected and removed.
- [ ] Reminder permission can be granted or declined.
- [ ] Reminder time can be changed and disabled.
- [ ] Export opens the system share sheet.
- [ ] Delete logs requires confirmation.
- [ ] Offline logging queues and later syncs.
- [ ] Two accounts cannot read each other’s data.
- [ ] Layout works on narrow and tablet-sized screens.
