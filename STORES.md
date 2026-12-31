# Klapkolist in the App Store and Google Play

The store apps are this same app inside a native shell ([Capacitor](https://capacitorjs.com)). There
is one code: change `js/` or `styles/` as before, and both the web version and the store apps get it.
The home-screen version keeps working exactly as it did.

| Where | What |
| --- | --- |
| `capacitor.config.json` | the app's id and name |
| `android/`, `ios/` | the two native projects (icon, launch screen, versions) |
| `js/native.js` | what goes through the phone instead of the browser: share sheet, clipboard, Android's back |
| `.github/workflows/apps.yml` | GitHub builds both apps after every change, so no Mac is needed for that |
| `privacy.html` | the privacy policy both stores ask for |

## Before the first release

**The app's id is `io.github.malejtonda.klapkolist` and can never change once it is in a store.** To
use another (say, a domain you own), change it before the first upload.

| | Apple | Google |
| --- | --- | --- |
| Account | [Apple Developer Program](https://developer.apple.com/programs/enroll/), 99 USD every year | [Play Console](https://play.google.com/console/signup), 25 USD once |
| You need | to be of legal age, two-factor sign-in, your own card | an ID, an Android phone to verify with, your own card |
| Shown in the store | your legal name | the developer name you choose |
| Before it goes public | a review by a person | a closed test: 12 testers for 14 days in a row (personal accounts), then a review |

When the year at Apple is not renewed, the app disappears from the App Store.

## What to fill in

- **Name:** Klapkolist. **Category:** Productivity. **Price:** free. **Language:** Czech.
- **Privacy policy:** `https://malejtonda.github.io/klapkolist-app/privacy.html` (online once this is
  in `main`).
- **Data collection:** none. The author receives nothing; Google Drive is off until the user connects
  their own.
- **Screenshots:** `node tools/e2e.mjs shots` makes them. Apple and Google each want their own sizes.
- **Note for the reviewer:** say that the app is for film crews, works fully offline with no account,
  and that connecting Google Drive is optional. Apple turns down apps that are only a website in a
  shell (guideline 4.2); working offline, the share sheet and the clipboard are the answer to that.

## Trying it

Every build on GitHub (*Actions → Apps*) ends with `klapkolist-android-test`, an `.apk` to open on an
Android phone, and a screenshot from the iPhone simulator. Use the `.apk` only for trying: a newer one
will not install over it, and removing it deletes its data. A real iPhone needs the Apple account
(TestFlight).

On a computer with Android Studio or Xcode, and Node.js 24: `npm install`, `npm run native`, then
`npx cap open android` or `npx cap open ios`.

## Releasing

1. Raise the version. Android: `versionCode` (by one, every upload) and `versionName` in
   `android/app/build.gradle`. iOS: `CURRENT_PROJECT_VERSION` and `MARKETING_VERSION` in
   `ios/App/App.xcodeproj/project.pbxproj` (both twice).
2. `npm run native`
3. **Android:** make an upload key once and keep it and its passwords safe, outside the repository:

   ```bash
   keytool -genkeypair -v -keystore klapkolist.jks -alias klapkolist -keyalg RSA -keysize 4096 -validity 10000
   ```

   Put `storeFile`, `storePassword`, `keyAlias` and `keyPassword` in `android/keystore.properties`
   (git ignores it), run `./gradlew bundleRelease` in `android/`, and upload
   `android/app/build/outputs/bundle/release/app-release.aab` in the Play Console.
4. **iOS:** in Xcode choose your team under *Signing & Capabilities*, then *Product → Archive →
   Distribute*. Without a Mac, GitHub can sign and upload it too; that step is added once the Apple
   account exists.

Changes to `js/` reach the web version by themselves, but store users only get them with a release.

## Moving from the home-screen version

The store app starts empty: phones do not share data between the two. In the old one *Nastavení →
Uložit zálohu do souboru*, in the new one *Nastavení → Obnovit ze souboru*. With Google Drive
connected: paste the same code in the new one and *Obnovit ze zálohy na Drive*. Check that everything
is there before deleting the old one.
