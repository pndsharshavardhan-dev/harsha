# Player test pack — Last Circle

## What testers should know

This is an early offline, single-player prototype. The other 15 fighters are computer-controlled. This test is for playability and bugs, not online matchmaking or purchases.

## Before sharing a build

1. Replace the example application ID and app name if needed.
2. Build and install the debug APK on at least two Android devices with different screen sizes. The GitHub Actions workflow can build a debug APK after the project is uploaded to a GitHub repository and Actions are enabled.
3. Keep the debug APK link private to the invited group. Do not share signing credentials.
4. Ask testers to use a device they own and to report device model, Android version, and steps to reproduce any issue. Do not request passwords or other sensitive data.

## 10-minute play session

- Start a match; verify the game responds and the mini-map, health, ammo, alive count, and kills appear.
- Move and aim with touch. Try the reload control and pause/resume.
- Collect a weapon and a medkit; verify ammo/health updates.
- Move outside the safe circle and back inside; check that the warning/health effect behaves as expected.
- Finish a match if possible; verify win/defeat state and that a new match can start.
- Background and reopen the app; note whether it resumes or restarts clearly.
- Repeat in landscape and portrait if the device allows. Note clipping, tiny text, stutter, overheating, or missed touches.

## Feedback form

For each issue, record: device + Android version; what you expected; what happened; steps to reproduce; screenshot/video only if it contains no private information; severity (blocker / major / minor).

Quick ratings, 1–5: controls __ / clarity __ / performance __ / fun __. Would you play another round? yes / no. What one change would most improve it? __

## Google Play test track

Upload a signed AAB to an internal test for early QA, then use a closed test for broader testing. For personal Play Console accounts created after 13 November 2023, Google currently requires at least 12 testers to remain opted in continuously for 14 days before applying for production access. The developer must add testers and share Play's opt-in link through their own account; this project cannot recruit or enroll them. See [Google's current testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465).

Keep a simple record of build version, dates, tester count, feedback themes, fixes, and retest results. Never claim testers participated until they actually opt in and test.
