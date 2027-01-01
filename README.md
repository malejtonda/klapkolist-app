# Klapkolist

Klapkolist for shooting days: záběry, takes and notes from režie, kamera and zvuk.
A small web app that installs on the home screen of an iPhone or Android phone and works without a signal.

## Give it to someone

Send them the link, nothing else is needed. It is free, and there is no account or store:

> Klapkolist do telefonu: https://malejtonda.github.io/klapkolist-app/
> Otevři odkaz v telefonu a udělej, co ti napíše.

Opened in a phone's browser, the app first shows how to install it on that phone: the steps on an
iPhone, an *Install* button (or the steps) on Android, and how to get to Safari or Chrome when the
link was opened inside Instagram or Messenger. From the home screen it then works with no signal.

To have their shooting days sent to your Google Drive, also send them a code
([google/README.md](google/README.md), part 3): they paste it in *Nastavení → Připojit Google Drive*.

## Hosting

The app is served by GitHub Pages: *Settings → Pages → Deploy from a branch*, branch `main`, folder
`/ (root)`. What is merged into `main` is online a minute later. (Pages on a private repository needs a
paid GitHub plan. There are no secrets in this one, and the data never leaves the phone.)
If the address changes, change it in `index.html` too (`og:image`).

## Where the data is

**Your data lives on the phone**, inside the app, saved in two places at once, with automatic
snapshots you can go back to (*Nastavení → Starší verze*). The home-screen app and a Safari tab do
not share data, and Safari deletes a tab's data after about a week without use, so always use the
home-screen app. Deleting the app from the home screen deletes its data: connect Google Drive
(below) so there is a copy elsewhere.

## Google Sheets and backups

Connected to Google Drive, the app sends each shooting day to a formatted Google Sheet by itself
and keeps a backup of everything. Setup, once, about ten minutes: [google/README.md](google/README.md).
Without it, *Export / kopírovat* on a shooting day gives the same table to paste into Sheets.

**Updates:** upload the changed files. The next time the app is opened with a signal it downloads
the new version in the background (all files, or nothing if the download fails), and the launch
after that runs it.

## How the code is organised

Plain HTML, CSS and JavaScript modules. No build step: the files in the repository are the app.

| File | What it holds |
| --- | --- |
| `index.html` | the page shell |
| `styles/` | `app.css` (the look), `fonts.css` (the self-hosted fonts in `fonts/`) |
| `sw.js` | the service worker that keeps the app on the phone; **lists every file** |
| `js/main.js` | start-up |
| `js/model.js` | the data (project → shooting days → záběry → takes), ratings, and every change to it |
| `js/sheet.js` | a shooting day as a table: export, import, and what is sent to Google Sheets |
| `js/store.js`, `js/idb.js` | saving on the phone (localStorage + IndexedDB) and the snapshots |
| `js/sync.js` | sending days and backups to Google Drive when there is a signal |
| `google/` | the script that runs in your Google account, and how to set it up |
| `js/dom.js`, `js/ui.js` | building the page: elements, icons, header, dialogs, menus |
| `js/nav.js` | screens and the back button |
| `js/keyboard.js` | keeping fields above the iPhone keyboard; its bar with quick notes, Další, Skrýt |
| `js/install.js` | whether the app is installed, and what installs it on this phone |
| `js/swipe.js` | swipe a take left to delete it |
| `js/screens/` | one file per screen; `day.js` + `take.js` are the shooting day |

When you add a file, add it to `FILES` in `sw.js` too (the tests check this).

## Tests

With Node.js 20 or newer: `npm test` (no install needed). To try the app on a computer:
`npm run serve` and open the address it prints. `node tools/e2e.mjs` clicks through the whole app
in Chromium (needs Playwright), with Google's side replaced by a stand-in.
