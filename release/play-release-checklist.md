# Google Play release checklist

Checked against official Google Play and Capacitor documentation on 1 December 2026. Policies and deadlines can change; check Play Console at submission.

## Project and build

- [ ] Replace `com.yourstudio.lastcircle` with a package ID you control and create the matching Play Console app.
- [ ] Generate Android project from Capacitor 8 and verify target SDK 36 in the generated Gradle configuration. Google Play's currently published requirement says new apps and updates must target API 36 or higher from 31 August 2026.
- [ ] Configure a unique increasing version code, version name, launcher icon, orientation behavior, and app signing.
- [ ] Build a signed Android App Bundle; test install, offline startup, touch controls, background/foreground, supported device sizes, and crash behavior.
- [ ] Keep upload keystore and credentials in a secure backup. Never include them in source control or this archive.

## Play Console declarations

- [ ] Complete the store listing, developer details, app access, target audience, content rating/IARC questionnaire, ads declaration, and Data safety form based on the final build.
- [ ] Host the privacy policy at a publicly accessible, non-geofenced URL, link it in Play Console, and make it available in-app. Fill in the developer identity and contact first.
- [ ] If you later add account creation, provide account deletion in-app and a web resource for deletion requests.
- [ ] Upload an original 512×512 listing icon, 1024×500 feature graphic, and at least two real screenshots meeting Play's format/dimension requirements. Current screenshots and a feature graphic are not included in this package.
- [ ] Ensure listing text and images represent the actual offline solo game; Google Play store-listing rules restrict graphic violence in listing assets.
- [ ] If adding ads or purchases, complete related declarations and integrate compliant SDKs/billing. Update privacy disclosures/Data safety for every data-collecting SDK.
- [ ] Review current closed-testing requirements shown for your account and country, then submit to the appropriate test track and resolve tester feedback before production.

## Publish and operate

- [ ] Complete identity, address, payment, tax, and developer account setup in your own Play Console account.
- [ ] Review all IARC rating results and listing translations; respond to policy or review requests.
- [ ] Monitor crashes, reviews, and policy notices after launch. Plan updates for future target-API deadlines.

No build or publication is represented as complete by this checklist. Google Play approval and revenue are not guaranteed.

## Official references

- [Google Play target API level requirements](https://support.google.com/googleplay/android-developer/answer/11926878)
- [Google Play user data, Data safety, and privacy policy](https://support.google.com/googleplay/android-developer/answer/10144311)
- [Google Play payments policy](https://support.google.com/googleplay/android-developer/answer/9858738)
- [Google Play store listing preview assets](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Google Play store listing best practices](https://support.google.com/googleplay/android-developer/answer/13393723)
- [Google Play content ratings](https://support.google.com/googleplay/android-developer/answer/9859655)
- [Capacitor 8 Android target SDK guidance](https://capacitorjs.com/docs/v8/android/setting-target-sdk)
