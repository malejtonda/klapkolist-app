import { showToast } from './dom.js';
import { load, onSaveError, onExternalChange } from './store.js';
import { navigate, refresh, goBack, canGoBack } from './nav.js';
import { initKeyboard } from './keyboard.js';
import { initSync } from './sync.js';
import { closeOverlay } from './ui.js';
import { isNative, onBackButton } from './native.js';
import { screenProjects } from './screens/projects.js';

onSaveError(() => showToast('Uložení selhalo — zkontrolujte místo v telefonu', { ms: 5000 }));
// the app is open twice and the other copy saved: show its data rather than overwrite it later
onExternalChange(() => { if (!document.activeElement?.matches('input, textarea')) refresh(); });

await load();
await initSync();
initKeyboard();
navigate(screenProjects);
onBackButton(() => { if (closeOverlay()) return true; if (!canGoBack()) return false; goBack(); return true; });

// Keeps the app on the phone, so it opens with no signal (see sw.js). The store version is already
// there, and a kept copy would hide its updates.
if (!isNative && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
