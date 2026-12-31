// The App Store / Google Play version is this same app inside a native shell (Capacitor, see
// STORES.md). What the browser does badly or not at all there goes through the phone itself;
// everything else is identical. In the browser isNative is false and nothing here runs.
const cap = typeof window === 'undefined' ? undefined : window.Capacitor;
export const isNative = !!cap?.isNativePlatform?.();

// The phone's share sheet with a file: save to Files, AirDrop, mail…
export async function shareFile(filename, text){
  const { Filesystem, Share } = cap.Plugins;
  const { uri } = await Filesystem.writeFile({ path: filename, data: text, directory: 'CACHE', encoding: 'utf8' });
  try{ await Share.share({ files: [uri] }); }
  catch(e){ if (!/cancel/i.test(e?.message)) throw e; }   // closing the sheet is not a failure
}

export async function copyText(text){
  if (isNative) await cap.Plugins.Clipboard.write({ string: text });
  else await navigator.clipboard.writeText(text);
}
export async function pasteText(){
  return isNative ? (await cap.Plugins.Clipboard.read()).value : navigator.clipboard.readText();
}

// Android's back button or gesture. The handler returns false when there is nowhere to go back to;
// the app then goes to the background, as Android apps do.
export function onBackButton(handler){
  if (isNative) cap.Plugins.App.addListener('backButton', () => { if (handler() === false) cap.Plugins.App.minimizeApp(); });
}
