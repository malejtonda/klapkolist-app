// Copies the app's files to www/, the folder that is packed into the iOS and Android apps.
// The list is the one the service worker uses, so there is a single list to keep up to date.
// usage: npm run www     (npm run native also hands them to the iOS and Android projects)
import { cpSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const www = join(root, 'www');
const files = [...readFileSync(join(root, 'sw.js'), 'utf8').matchAll(/^\s*'\.\/([^']+)',?$/gm)].map(m => m[1]);

rmSync(www, { recursive: true, force: true });
files.forEach(f => cpSync(join(root, f), join(www, f)));
console.log(`www/: ${files.length} files`);
