// shared-parts.mjs — what every page of the site has: its head, the notice about the mobile mode, the buttons in the upper corner, the form for an address, the last call, the footer and its two small pages.
//
// Does:      gives these parts in one language, for a page at its own path: '' is the page of the game, 'roadmap/' the open roadmap.
// Does not:  know what a page says between them.
// Used by:   page-markup.mjs, roadmap-markup.mjs. page-panels.js makes its buttons work, page-address.js its form.
export const PAGE_ADDRESS = 'https://marola.online/';
export const GAME_ADDRESS = 'https://marola.xokepoint.com';

// a link that leaves by a button of sharing says so: Google Analytics reads these three names by itself, and tells the friend who comes by it from who came on his own
export const linkToShare = (link, source, campaign = 'page') => `${link}${link.includes('?') ? '&' : '?'}utm_source=${source}&utm_medium=share&utm_campaign=${campaign}`;

const AUTHOR_LINKS = [
  ['LinkedIn', 'https://www.linkedin.com/in/seufagner/', 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'],
  ['GitHub', 'https://github.com/fagnermourafeitosa', 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'],
];
// a coffee for the author, paid with Pix: only banks in Brazil know it, and the English page says so. The same code is drawn in assets/pictures/coffee-pix.svg
const COFFEE_PIX = '00020126670014BR.GOV.BCB.PIX0121fagnermoura@gmail.com0220Marola surf agradece5204000053039865802BR5920Fagner Moura Feitosa6009SAO PAULO62140510Vo3htDubFi6304A3E8';
// the sign of WhatsApp, from simple-icons (CC0)
const WHATSAPP_SIGN = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';
const COFFEE_CUP = 'M3 8h14v7.5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h1.6a3.9 3.9 0 0 1 0 7.8h-2l.5-2.1h1.5a1.8 1.8 0 0 0 0-3.6H17zM2 21.7h16v1.7H2zM6.4 1c-1.5 1.9 1.4 3 0 5.2h1.9c1.4-2.2-1.5-3.3 0-5.2zM11 1c-1.5 1.9 1.4 3 0 5.2h1.9c1.4-2.2-1.5-3.3 0-5.2z';

export function sharedParts(lang, path = '') {
  const pt = lang === 'pt',
    L = (en, ptWords) => (pt ? ptWords : en),
    root = `${pt ? '../' : ''}${path && '../'}`,
    asset = file => `${root}assets/${file}`,
    home = pt ? `${PAGE_ADDRESS}pt/` : PAGE_ADDRESS,
    address = `${home}${path}`;

  const play = (words, extra = '', beach = '') => `<a class="plate ${extra}" href="${GAME_ADDRESS}${beach}">${words}</a>`;

  // opens the small page with the code of Pix
  const coffeeWords = L('Buy me a coffee', 'Me paga um café');
  const coffee = (look, words) => `<button type="button" class="${look} coffee-button" data-coffee aria-label="${coffeeWords}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${COFFEE_CUP}"/></svg>${words}</button>`;

  // the page goes to a friend as a link: WhatsApp opens with the words ready, and he only picks the friend
  const invitation = L('Look at this surfing game, it runs right in the browser. Bet you can\'t get barreled:', 'Olha esse jogo de surfe, roda direto no navegador. Duvido você pegar um tubo:'),
    whatsApp = (look, words, { way = 'whatsapp', message = `${invitation} ${linkToShare(home, 'whatsapp')}` } = {}) => `<a class="${look} whatsapp-button" data-share-way="${way}" href="https://wa.me/?text=${encodeURIComponent(message)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WHATSAPP_SIGN}"/></svg>${words}</a>`;

  const CC_BY = version => `<a href="https://creativecommons.org/licenses/by/${version}/">CC BY ${version}</a>`;
  // what others made, who made it, and the licence, which asks to be named
  const CREDITS = [
    [L('Face of the surfer', 'Rosto do surfista'), `${L('The scan "Infinite", by Lee Perry-Smith', 'Escaneamento "Infinite", de Lee Perry-Smith')}, <a href="https://www.triplegangers.com">Triplegangers</a>`, CC_BY('3.0')],
    [L('Short shorts', 'Sunga'), 'Mindfront, MakeHuman Community', CC_BY('4.0')],
    [L('Skin tones', 'Tons de pele'), `Monk Skin Tone Scale, ${L('by', 'de')} Ellis Monk`, CC_BY('4.0')],
  ];

  const head = ({ title, about, firstPicture, styles = ['page-style.css'], scripts = ['page-panels.js', 'page-address.js'] }) => `<!doctype html>
<html lang="${pt ? 'pt-BR' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${path ? '' : `<script src="${root}challenge-to-the-game.js" data-game-address="${GAME_ADDRESS}"></script>\n`}<title>${title}</title>
<meta name="description" content="${about}">
<meta name="theme-color" content="#e2483f">
<link rel="canonical" href="${address}">
<link rel="alternate" hreflang="en" href="${PAGE_ADDRESS}${path}">
<link rel="alternate" hreflang="pt" href="${PAGE_ADDRESS}pt/${path}">
<link rel="alternate" hreflang="x-default" href="${PAGE_ADDRESS}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Marola">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${address}">
<meta property="og:image" content="${PAGE_ADDRESS}assets/share/share-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${L('A woman with her board upright and a man in front of a red sunset bay, and the logo of Marola', 'Uma surfista com a prancha em pé e um surfista diante da baía no pôr do sol, e a marca Marola')}">
<meta property="og:locale" content="${pt ? 'pt_BR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('brand/marola-icon.svg')}" type="image/svg+xml">
<link rel="preload" as="image" href="${asset(firstPicture)}">
${styles.map(file => `<link rel="stylesheet" href="${root}${file}">`).join('\n')}
${scripts.map(file => `<script src="${root}${file}" defer></script>`).join('\n')}
<script src="${root}page-visits.js" type="module"></script>
</head>
`;

  // the first thing one reads on every page. It leads to the part of the phone on the page of the game
  const mobileNotice = `<a class="mobile-notice" href="${path && '../'}#phone"><b class="strip">Beta</b><span class="read-on-computer">${L('Mobile mode already runs on iPhone and Android.', 'O modo mobile já roda no iPhone e no Android.')}</span><span class="read-on-phone">${L('Already runs on iPhone and Android.', 'Já roda no iPhone e no Android.')} <em>${L('On a computer it\'s already at 100%.', 'No computador já está 100%.')}</em></span></a>`;

  // the upper right corner. A page may put a button of its own before the others
  const corner = (first = '') => `  <div class="cover-corner">
${first}    ${coffee('corner-button', `<span class="long">${coffeeWords}</span><span class="short" aria-hidden="true">${L('Coffee', 'Café')}</span>`)}
    ${whatsApp('corner-button', L('WhatsApp it', 'Manda no zap'))}
    <a class="corner-button" href="${root}${pt ? '' : 'pt/'}${path}" hreflang="${pt ? 'en' : 'pt'}" lang="${pt ? 'en' : 'pt-BR'}">${pt ? 'English' : 'Português'}</a>
  </div>
`;

  // who wants to hear of something leaves his address, and on the roadmap an idea before it. words hold the label of the first field; page-address.js sends it and answers him
  const addressForm = ({ subject, form, question, words, button, worked, promise = '', idea = '' }) => `<form class="frame ask-address ${subject}" data-email-intent="${subject}" action="${form}" method="post" novalidate data-sending="${L('Sending…', 'Enviando…')}" data-failed="${L('It didn\'t go through. Try again.', 'Não foi. Tente de novo.')}" data-wrong="${L('That email doesn\'t look right.', 'Esse email não parece certo.')}" data-worked="${worked}">
    <div>
      ${words}
    </div>
    <div>
      ${idea}<div class="address-field">
        <input id="${subject}-email" name="${question}" type="email" required pattern=".+@.+\\..+" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${L('your email', 'seu email')}" aria-describedby="${promise ? `${subject}-promise ` : ''}${subject}-answer">
        <button class="plain-button">${button}</button>
      </div>
      ${promise ? `<p class="address-promise" id="${subject}-promise">${promise}</p>` : ''}
      <p class="address-answer" id="${subject}-answer" role="status"></p>
    </div>
  </form>`;

  const lastCall = title => `<section class="last-call">
  <h2>${L('Your wave is coming.', 'Sua onda está vindo.')}</h2>
  <p>${L('The first one is a barrel: the game shows you what to press and waits for you. Free, in the browser.', 'A primeira já é um tubo: o jogo mostra o que apertar e espera por você. De graça, no navegador.')}</p>
  ${play(L('Play', 'Jogar'), 'huge')}
  <div class="send-page">
    ${whatsApp('plate', L('WhatsApp it', 'Manda no zap'))}
    <button type="button" class="plain-button" data-share data-link="${linkToShare(address, 'share-button').replaceAll('&', '&amp;')}" data-title="${title}" data-copied="${L('Link copied', 'Link copiado')}">${L('Share the link', 'Compartilhar o link')}</button>
  </div>
</section>
`;

  const footer = `<footer>
  <div class="author">${coffee('plate', coffeeWords)}<p>${L('Made by', 'Feito por')} Fagner Moura <svg class="heart" viewBox="0 0 24 24" role="img" aria-label="${L('with love', 'com amor')}"><path d="M12 21.4C5.2 16.2 1 12.4 1 7.6 1 4.2 3.6 1.8 6.7 1.8c2.2 0 4.2 1.2 5.3 3.2 1.100-2 3.100-3.2 5.300-3.200C20.400 1.800 23 4.2 23 7.600c0 4.800-4.2 8.600-11 13.800Z"/></svg></p><div class="author-links">${AUTHOR_LINKS.map(([name, address, shape]) => `<a href="${address}" rel="me noopener" aria-label="${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${shape}"/></svg></a>`).join('')}</div></div>
  <p><i>Marola</i> ${L('is Brazilian Portuguese for a small wave. Don\'t believe it.', 'é onda pequena. Não acredite.')}</p>
  <p><button type="button" class="credits-link" data-credits>${L('Credits', 'Créditos')}</button></p>
</footer>
<dialog class="frame credits" aria-labelledby="credits-title">
  <h3 id="credits-title">${L('Credits', 'Créditos')}</h3>
  <dl>${CREDITS.map(([what, made, licence]) => `<div><dt>${what}</dt><dd>${made}</dd><dd>${licence}</dd></div>`).join('')}</dl>
  <p>${L('All three were changed for the game.', 'Os três foram modificados para o jogo.')}</p>
  <form method="dialog"><button class="plain-button">${L('Close', 'Fechar')}</button></form>
</dialog>
<dialog class="frame coffee" aria-labelledby="coffee-title">
  <h3 id="coffee-title">${coffeeWords}</h3>
  <p>${L('Any amount you like, by Pix, from a bank in Brazil.', 'Por Pix, no valor que você quiser.')}</p>
  <img src="${asset('pictures/coffee-pix.svg')}" alt="${L('QR code of Pix for Fagner Moura Feitosa', 'QR code do Pix para Fagner Moura Feitosa')}" width="240" height="240" loading="lazy">
  <button type="button" class="plate" data-copy-pix="${COFFEE_PIX}" data-copied="${L('Code copied', 'Código copiado')}">${L('Copy the Pix code', 'Copiar código Pix')}</button>
  <form method="dialog"><button class="plain-button">${L('Close', 'Fechar')}</button></form>
</dialog>
`;

  return { pt, L, asset, play, head, mobileNotice, corner, whatsApp, addressForm, lastCall, footer };
}
