// Is this the installed app, or a phone's browser where someone has just opened the link?
// In the browser the first screen shows how to install it (js/screens/install.js).

// What the person has to do: 'ios' · 'android' · 'inapp' (the link was opened inside Instagram,
// Messenger…, which cannot install anything) · null when installed, or not on a phone.
export function installWay({ ua, touch, standalone }){
  if (standalone) return null;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touch);   // an iPad says it is a Mac
  const android = /Android/.test(ua);
  if (!ios && !android) return null;
  const inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Snapchat|TikTok|musical_ly|; wv\)/.test(ua) || (ios && !/Safari\//.test(ua));
  return inApp ? 'inapp' : ios ? 'ios' : 'android';
}
export const thisPhone = () => installWay({
  ua: navigator.userAgent,
  touch: navigator.maxTouchPoints > 1,
  standalone: navigator.standalone === true || matchMedia('(display-mode: standalone)').matches
});

// Chrome on Android offers to install the app itself, a moment after the page opens. Keep the offer
// for our own button. state: 'none' · 'offered' · 'installed'
let offer = null, state = 'none', watcher = () => {};
export const installState = () => state;
export function onInstallState(fn){ watcher = fn; }
function become(s){ state = s; watcher(); }
if (typeof window !== 'undefined'){
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; become('offered'); });
  window.addEventListener('appinstalled', () => { offer = null; become('installed'); });
}
// Chrome's own "Install?" question. An offer can be used only once.
export async function install(){
  const o = offer;
  offer = null;
  if (!o) return;
  await o.prompt();
  become((await o.userChoice).outcome === 'accepted' ? 'installed' : 'none');
}
