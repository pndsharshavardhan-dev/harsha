# The Game — Android prototype

The Game is an original mobile battle-royale practice prototype. It has a landscape home lobby with a front-facing 3D operator preview, TPP/FPP camera selection, Solo/Duo/Squad practice modes, three operator looks, six weapons, touch movement/aim/fire/reload, animated AI opponents, pickups, a textured training island, and a shrinking storm. Original procedural background music and generated sound effects have separate volume controls. Progress is stored locally on the device.

This build is offline and uses AI opponents. It does not include online matchmaking, real-player servers, accounts, ads, billing, or a Play Store release. The quick APK build is unsigned debug software for device testing.

## Build

Requirements: Node.js 22+, Java 21, and Android SDK 36.

1. Install dependencies with `npm install`.
2. Run `npm run setup` to build the web game, create the Android project, generate app icons, and lock the Android activity to landscape.
3. Open the generated Android project in Android Studio and test on real phones.
4. Before Play release, set a package name owned by the publisher, create a secure upload key, add privacy/data-safety disclosures, complete content rating and age-target declarations, test monetization, and build a signed AAB.

## Project files

- `src/` — 3D game runtime, character motion, and responsive UI styles.
- `assets/` — original app icon artwork and Android icon source files.
- `release/` — store copy, policy notes, test plan, and release checklist.
- `www/` — preserved first prototype source and privacy text.
- `public/` — privacy page copied into the Android web bundle.

The prototype uses original code-built 3D characters and environments, with an original icon and synthesized music. It is a foundation for iteration, not a finished commercial game. Do not advertise it as a live online multiplayer game or claim guaranteed income.

