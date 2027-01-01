import { el, icon, showToast } from '../dom.js';
import { data } from '../store.js';
import { navReset } from '../nav.js';
import { renderApp, header, scrollArea, primaryButton } from '../ui.js';
import { thisPhone, installState, onInstallState, install } from '../install.js';
import { screenProjects } from './projects.js';

// The buttons as the phone names them, so they can be found by looking.
const czech = /^(cs|sk)/i.test(navigator.language || 'cs');
const name = (cs, en) => el('b', null, czech ? cs : en);
const sign = which => icon(which, 'step-ico');

// Each step: what to tap, and a smaller line for when it isn't where expected.
function steps(way){
  if (way === 'inapp') return [
    [['Klepněte na tlačítko dole. Zkopíruje odkaz.']],
    [['Otevřete ', el('b', null, /Android/.test(navigator.userAgent) ? 'Chrome' : 'Safari'), ' a odkaz vložte do řádku s adresou.']]
  ];
  if (way === 'ios') return [
    [['Klepněte na ', sign('share'), name('Sdílet', 'Share')], ['Nevidíte ho? Je schovaný pod ', sign('dots'), ' vedle adresy.']],
    [['Sjeďte níž a zvolte ', name('Přidat na plochu', 'Add to Home Screen')], ['Když tam není, rozbalte další možnosti na konci seznamu.']],
    [['Vpravo nahoře klepněte na ', name('Přidat', 'Add')]],
    [['Zavřete prohlížeč a otevřete Klapkolist z plochy']]
  ];
  return [
    [['Klepněte na ', sign('dotsV'), ' vpravo nahoře']],
    [['Zvolte ', name('Přidat na plochu', 'Add to Home screen')], ['Někde se jmenuje ', name('Nainstalovat aplikaci', 'Install app'), '.']],
    [['Potvrďte ', name('Nainstalovat', 'Install')]],
    [['Zavřete prohlížeč a otevřete Klapkolist z plochy']]
  ];
}
const stepList = way => el('ol', { className: 'steps' }, steps(way).map(([what, help]) =>
  el('li', null, el('div', null, ...what), help ? el('div', { className: 'step-help' }, ...help) : null)));

async function copyLink(){
  try{ await navigator.clipboard.writeText(location.origin + location.pathname); showToast('Odkaz zkopírován'); }
  catch{ showToast('Nešlo zkopírovat — podržte prst na odkazu výš', { ms: 4000 }); }
}

// The first screen when the link is opened in a phone's browser.
export function screenInstall(){
  const way = thisPhone(), state = way === 'android' ? installState() : 'none';
  onInstallState(() => { if (document.querySelector('.install')) screenInstall(); });
  const text = state === 'installed' ? ['Hotovo', 'Zavřete prohlížeč a otevřete Klapkolist z plochy telefonu.']
    : way === 'inapp' ? ['Otevřete odkaz v\u00a0prohlížeči', 'Tady uvnitř jiné aplikace Klapkolist nainstalovat nejde.']
    : ['Přidejte si Klapkolist do telefonu', 'Je zdarma, otevírá se jako každá jiná aplikace a funguje i bez signálu.'];
  const content = scrollArea(null);
  content.classList.add('install');
  content.append(el('h2', { className: 'display' }, text[0]), el('p', { className: 'hint' }, text[1]));
  if (state === 'offered') content.append(el('div', { className: 'stack' }, primaryButton('Nainstalovat', install)));
  else if (state !== 'installed') content.append(stepList(way));
  if (way === 'inapp') content.append(
    el('p', { className: 'install-link' }, location.origin + location.pathname),
    el('div', { className: 'stack' }, primaryButton('Kopírovat odkaz', copyLink)));
  // on the iPhone the browser and the installed app do not share data
  if (way === 'ios' && data.projects.length) content.append(el('p', { className: 'hint' },
    'Co už máte zapsané tady, se samo nepřenese: v Nastavení zvolte Uložit zálohu do souboru a v nainstalované aplikaci Obnovit ze souboru.'));
  if (state !== 'installed') content.append(
    el('button', { className: 'text-btn install-skip', onClick: () => navReset(screenProjects) }, 'Pokračovat bez instalace'),
    el('p', { className: 'step-help' }, 'V prohlížeči může telefon data po čase smazat.'));
  renderApp(header('Klapkolist'), content);
}
