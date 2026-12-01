# Last Circle — Android release workspace

This archive contains an offline, single-player arena survival game: one human player, 15 simulated opponents, four weapon types, pickups, and a shrinking zone. It is not an online multiplayer battle royale and has no accounts, server, ads, analytics, or purchases.

## What changed

- Added a touch-friendly reload button and a pause/resume flow.
- Added a Play package setup using Capacitor 8, whose Android target SDK support is API 36.
- Added draft store listing copy, a privacy policy draft, monetization guidance, and a release checklist under `release/`.

## Build the Android project

Requirements: Node.js 22+, Android Studio 2025.2.1 or later, Android SDK 36, and Java 21 recommended by the Capacitor 8 migration guidance.

1. Choose an app ID you control, then replace the placeholder `com.yourstudio.lastcircle` in `capacitor.config.json`. Set the same ID in Play Console before creating the app; changing it after publication means creating a different app.
2. Install dependencies with `npm install`.
3. Generate the native Android project and icons with `npm run setup`.
4. Open it with `npm run open`, sync Gradle, and run it on multiple Android devices. Check touch controls, safe areas, pause/resume, rotations, performance, audio behavior, and offline startup.
5. For Play, create and securely back up your own upload key, set a unique increasing `versionCode`, and build a signed Android App Bundle (AAB) from Android Studio.

The ZIP did not include an `android/` directory, Gradle wrapper, lockfile, or generated AAB. Those are created/checked during the build steps above; this workspace does not contain a signed release build.

## Release documents

- `release/store-listing.md` — draft Play listing and marketing positioning.
- `release/privacy-policy-draft.md` — policy text to complete, host publicly, and link in the app and Play Console.
- `release/monetization.md` — realistic monetization options and required implementation work.
- `release/play-release-checklist.md` — current policy and submission steps.
- `release/player-test-plan.md` — device test steps and Play closed-test guidance.
- `release/closed-test-invite-draft.md` — invitation text you can send to your own testers.
- `.github/workflows/android-debug.yml` — builds an unsigned debug APK in GitHub Actions and saves it as an artifact after you upload this folder to a GitHub repository and enable Actions.

All declarations, ratings, rights checks, and the final privacy disclosures must match the actual shipped build and your developer account. The drafts are not legal advice or a guarantee of approval, users, or revenue.

