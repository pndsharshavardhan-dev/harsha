import fs from 'node:fs';

const manifest = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(manifest, 'utf8');
if (!xml.includes('android:screenOrientation="landscape"')) {
  const activity = /<activity\b([^>]*android:name="[^"]*MainActivity"[^>]*)>/;
  if (!activity.test(xml)) throw new Error('Could not find the Android MainActivity in AndroidManifest.xml');
  xml = xml.replace(activity, (_, attrs) => `<activity${attrs} android:screenOrientation="landscape">`);
  fs.writeFileSync(manifest, xml);
}

