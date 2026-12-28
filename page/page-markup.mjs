// page-markup.mjs — what the page says and in which order, once for both languages.
//
// Does:      gives the HTML of one language. Words stand where they are used: L('English', 'Português').
// Used by:   build-page.mjs.
import { readFileSync } from 'node:fs';

const MOVES_OF_THE_GAME = JSON.parse(readFileSync(new URL('./moves-of-the-game.json', import.meta.url), 'utf8'));
export const PAGE_ADDRESS = 'https://fagnermourafeitosa.github.io/marola-surf/';
const GAME_ADDRESS = 'https://marola.xokepoint.com';

// the clip of each move, by the name the game gives it. A carve has none: its drawing says it
const CLIP_OF_MOVE = { lip: 'off-the-lip', cutback: 'cutback', kick: 'kickout', tail: 'tail-slide', floater: 'floater', barrel: 'barrel', pigdog: 'pigdog', spin: 'spin-360', air: 'air', air360: 'air-360' };

const FLAGS = {
  pt: '<path fill="#d8392b" d="M0 0h30v20H0z"/><path fill="#1e9a52" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="5.6" fill="#ffc53a"/><path fill="#d8392b" stroke="#fff3d6" stroke-width=".9" d="M8.9 6.6h6.2v3.7q0 2.6-3.1 3.9-3.1-1.3-3.1-3.9z"/><path fill="#fff3d6" d="M10.4 8h3.2v2.2q0 1.4-1.6 2.2-1.6-.8-1.6-2.2z"/><circle cx="12" cy="9.9" r=".95" fill="#223a78"/>',
  br: '<path fill="#1e9a52" d="M0 0h30v20H0z"/><path fill="#ffc53a" d="M15 2 27.4 10 15 18 2.6 10z"/><circle cx="15" cy="10" r="4.5" fill="#223a78"/><path fill="none" stroke="#fff3d6" stroke-width="1.3" d="M10.8 8.9q4.9-.9 8.3 2.6"/>',
  us: `<path fill="#fff3d6" d="M0 0h30v20H0z"/>${[0, 1, 2, 3].map(i => `<path fill="#d8392b" d="M0 ${((i * 40) / 7).toFixed(2)}h30v2.86H0z"/>`).join('')}<path fill="#223a78" d="M0 0h13v11.43H0z"/>${[2.6, 6.5, 10.4].flatMap(x => [2.7, 5.7, 8.7].map(y => `<circle cx="${x}" cy="${y}" r=".95" fill="#fff3d6"/>`)).join('')}`,
};
const AUTHOR_LINKS = [
  ['LinkedIn', 'https://www.linkedin.com/in/seufagner/', 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'],
  ['GitHub', 'https://github.com/fagnermourafeitosa', 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'],
];
// the form "Marola landing - próxima praia" at Google Forms: who sends his address to it stands among its answers, and only the author sees them. Public by nature, it can only add somebody
const ADDRESS_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfV07ZxuKO3R3lZuYY7OKc-yj_2GQ44RfMMrWESOIrO5FJuIg/formResponse',
  ADDRESS_QUESTION = 'entry.1199842890';
// a coffee for the author, paid with Pix: only banks in Brazil know it, and the English page says so. The same code is drawn in assets/pictures/coffee-pix.svg
const COFFEE_PIX = '00020126670014BR.GOV.BCB.PIX0121fagnermoura@gmail.com0220Marola surf agradece5204000053039865802BR5920Fagner Moura Feitosa6009SAO PAULO62140510Vo3htDubFi6304A3E8';
// the sign of WhatsApp, from simple-icons (CC0)
const WHATSAPP_SIGN = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';
const COFFEE_CUP = 'M3 8h14v7.5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h1.6a3.9 3.9 0 0 1 0 7.8h-2l.5-2.1h1.5a1.8 1.8 0 0 0 0-3.6H17zM2 21.7h16v1.7H2zM6.4 1c-1.5 1.9 1.4 3 0 5.2h1.9c1.4-2.2-1.5-3.3 0-5.2zM11 1c-1.5 1.9 1.4 3 0 5.2h1.9c1.4-2.2-1.5-3.3 0-5.2z';
const ARROW_TURN = { up: 0, right: 90, down: 180, left: 270 };
const arrow = way => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.5M6 11l6-6 6 6" transform="rotate(${ARROW_TURN[way]} 12 12)"/></svg>`;

export function pageMarkup(lang) {
  const pt = lang === 'pt',
    L = (en, ptWords) => (pt ? ptWords : en),
    root = pt ? '../' : '',
    asset = path => `${root}assets/${path}`,
    address = pt ? `${PAGE_ADDRESS}pt/` : PAGE_ADDRESS,
    title = L('Marola: there is no trick button', 'Marola: não existe botão de manobra'),
    about = L(
      'A surfing game in your browser. The wave, the wind and your weight decide what happens. Free, nothing to install.',
      'Um jogo de surfe no navegador. Quem decide é a onda, o vento e o seu peso. De graça, sem instalar nada.',
    );

  // the touch controls, taken out of the game as they lie on the screen
  const touchControl = name => `<img class="touch-control" src="${asset(`controls/${name}.svg`)}" alt="" width="60" height="60">`;
  const KEY_NAME = { up: L('up', 'para cima'), down: L('down', 'para baixo'), left: L('left', 'esquerda'), right: L('right', 'direita') };
  const key = name =>
    ARROW_TURN[name] !== undefined
      ? `<kbd>${arrow(name)}<span class="unseen">${KEY_NAME[name]}</span></kbd>`
      : name === 'space'
        ? `<kbd class="for-keys">${L('Space', 'Espaço')}</kbd><span class="for-thumbs">${touchControl('big-button-wave')}<span class="unseen">${L('big button', 'botão grande')}</span></span>`
        : `<kbd class="for-keys">X</kbd><span class="for-thumbs">${touchControl('hand-button')}<span class="unseen">${L('hand', 'mão')}</span></span>`;
  // a film that the page starts when it comes into view: page-behaviour.js. An upright screen gets its square cut, except when it has only one
  const clip = (name, words, extra = '', oneCut = false) =>
    `<div class="clip ${extra}"><video muted loop playsinline preload="none" data-film="${asset(`films/${name}`)}"${oneCut ? ' data-one-cut' : ''} aria-label="${words}"></video><noscript><img src="${asset(`films/${name}.webp`)}" alt="${words}"></noscript></div>`;
  const picture = (path, words, width, height) => `<img src="${asset(path)}" alt="${words}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
  // the same picture, but on an upright screen a square cut of it
  const pictureOrSquare = (path, words, width, height) => `<picture><source media="(max-width: 700px)" srcset="${asset(path.replace('.webp', '-square.webp'))}">${picture(path, words, width, height)}</picture>`;
  const play = (words, extra = '', beach = '') => `<a class="plate ${extra}" href="${GAME_ADDRESS}${beach}">${words}</a>`;

  // who wants to hear of something leaves his address. The words on the left hold the label of the field: page-behaviour.js answers him
  const askAddress = (subject, words, promise = '', worked = L('Got it. I\'ll tell you.', 'Anotado. Eu te aviso.')) => `<form class="frame ask-address ${subject}" data-email-intent="${subject}" action="${ADDRESS_FORM}" method="post" novalidate data-sending="${L('Sending…', 'Enviando…')}" data-failed="${L('It didn\'t go through. Try again.', 'Não foi. Tente de novo.')}" data-wrong="${L('That email doesn\'t look right.', 'Esse email não parece certo.')}" data-worked="${worked}">
    <div>
      ${words}
    </div>
    <div>
      <div class="address-field">
        <input id="${subject}-email" name="${ADDRESS_QUESTION}" type="email" required pattern=".+@.+\\..+" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${L('your email', 'seu email')}" aria-describedby="${promise ? `${subject}-promise ` : ''}${subject}-answer">
        <button class="plain-button">${L('Tell me', 'Me avisa')}</button>
      </div>
      ${promise ? `<p class="address-promise" id="${subject}-promise">${promise}</p>` : ''}
      <p class="address-answer" id="${subject}-answer" role="status"></p>
    </div>
  </form>`;

  // the field for who waits for the mobile mode, on the cover of a phone and in the part of the phone
  const mobileReady = L('Want to know when it\'s ready?', 'Quer saber quando ficar pronto?'),
    mobileNoted = L('Got it.', 'Anotado.');

  // the sign of the level, drawn as in the game: in a board a wave runs towards the ball that holds the number. page-behaviour.js lets it run; until then he stands on the last level
  const LEVEL_BOARD = 'M4 36C30 17 84 13 150 14L232 17L232 55L150 58C84 59 30 55 4 36Z',
    LEVEL_DROPS = [[-46, -14, 5], [-37, -35, 3.5], [-15, -46, 4.5], [11, -47, 3], [33, -38, 4.5], [46, -16, 3], [47, 13, 3.5]],
    levelSign = `<svg class="level-sign last" viewBox="-4 -14 304 108" role="img" aria-label="${L('The sign of the level in the game: a board in which a wave comes in, and at its end the number', 'O sinal de nível do jogo: uma prancha em que uma onda vem vindo e, na ponta, o número')}">
    <defs><clipPath id="level-board"><path d="${LEVEL_BOARD}"/></clipPath><linearGradient id="level-water" gradientUnits="userSpaceOnUse" x1="0" y1="14" x2="0" y2="58"><stop offset="0" stop-color="#18c6aa"/><stop offset="1" stop-color="#028f8b"/></linearGradient></defs>
    <g transform="translate(0 10)"><path class="level-under" d="${LEVEL_BOARD}"/><g clip-path="url(#level-board)"><g class="level-wave" transform="translate(262 0)"><path d="M-300 70V31L-96 32C-66 33-44 32-24 25C-14 20-4 17 5 21C13 25 14 33 8 37C9 31 3 28-2 31C-8 36-5 48 10 70Z" fill="url(#level-water)"/><path class="level-crest" d="M-24 25C-14 20-4 17 5 21C13 25 14 33 8 37"/></g><rect class="level-rest" x="0" y="8" width="240" height="62" fill="url(#level-water)"/><path class="level-part" d="M78 8V64M146 8V64"/></g><path class="level-edge" d="${LEVEL_BOARD}"/></g>
    <g transform="translate(246 46)">${LEVEL_DROPS.map(([x, y, size]) => `<circle class="level-drop" cx="${x}" cy="${y}" r="${size}"/>`).join('')}</g>
    <g class="level-round"><circle class="level-ball" cx="246" cy="46" r="34"/><text class="level-word" x="245" y="34">${L('Level', 'Nível')}</text><text class="level-number" x="243" y="69">3</text></g></svg>`;

  // opens the small page with the code of Pix
  const coffeeWords = L('Buy me a coffee', 'Me paga um café');
  const coffee = (look, words) => `<button type="button" class="${look} coffee-button" data-coffee aria-label="${coffeeWords}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${COFFEE_CUP}"/></svg>${words}</button>`;

  // the page goes to a friend as a link: WhatsApp opens with the words ready, and he only picks the friend
  const invitation = L('Look at this surfing game, it runs right in the browser. Your first wave is a barrel:', 'Olha esse jogo de surfe, roda direto no navegador. Sua primeira onda já é um tubo:'),
    whatsApp = (look, words) => `<a class="${look} whatsapp-button" href="https://wa.me/?text=${encodeURIComponent(`${invitation} ${address}`)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WHATSAPP_SIGN}"/></svg>${words}</a>`;

  const CC_BY = version => `<a href="https://creativecommons.org/licenses/by/${version}/">CC BY ${version}</a>`;
  // what others made, who made it, and the licence, which asks to be named
  const CREDITS = [
    [L('Face of the surfer', 'Rosto do surfista'), `${L('The scan "Infinite", by Lee Perry-Smith', 'Escaneamento "Infinite", de Lee Perry-Smith')}, <a href="https://www.triplegangers.com">Triplegangers</a>`, CC_BY('3.0')],
    [L('Short shorts', 'Sunga'), 'Mindfront, MakeHuman Community', CC_BY('4.0')],
    [L('Skin tones', 'Tons de pele'), `Monk Skin Tone Scale, ${L('by', 'de')} Ellis Monk`, CC_BY('4.0')],
  ];
  // in the order of the page
  const MENU = [
    ['phone', L('On your phone', 'No celular')],
    ['controls', L('Controls', 'Controles')],
    ['beaches', L('Beaches', 'Praias')],
    ['surfer', L('Surfer', 'Surfista')],
    ['giant', L('The giant', 'A gigante')],
    ['moves', L('Moves', 'Manobras')],
    ['mark', L('Your mark', 'Sua nota')],
  ];

  const REASONS = [
    [
      'air-360',
      L('Four directions, one button and a brake.', 'Quatro direções, um botão e um freio.'),
      L(
        'That is all you get. The rest is up to her: the force of the water, the speed, the moment the lip comes down. Read the wave, and the move comes.',
        'É tudo que você tem. O resto é com ela: a força da água, a velocidade, a hora em que a crista cai. Leia a onda, e a manobra sai.',
      ),
      L('An air 360 in front of the Dois Irmãos', 'Um aéreo 360 na frente dos Dois Irmãos'),
    ],
    [
      'spin-360',
      L('She carries you. Or she drops you.', 'A onda te leva. Ou te larga.'),
      L(
        'Water runs up the wall and pushes the board. Find the line and you fly. Stand still and you sink, and she leaves without you.',
        'A água sobe pela parede e empurra a prancha. Achou a linha, você voa. Parou, afundou, e ela vai embora sem você.',
      ),
      L('A 360 on the wave at sunset, in a fan of water', 'Um 360 na onda ao pôr do sol, num leque de água'),
    ],
    [
      'barrel',
      L('The wind plays too.', 'O vento também joga.'),
      L(
        'Offshore opens the barrel. Onshore shuts it, but holds the board to your feet in the air. And no wave comes twice.',
        'O terral abre o tubo. O maral fecha, mas segura a prancha no seu pé lá no alto. E nenhuma onda se repete.',
      ),
      L('A surfer comes out of a barrel of seven seconds', 'Um surfista sai de um tubo de sete segundos'),
    ],
  ];

  // how he takes it, in the pictures of the reactions that each temper has in the game
  const TEMPERS = [
    ['hot-headed', L('Hot-headed', 'Esquentado'), L('Sitting on his board, a surfer with blue hair slaps the water with both hands, and it flies up around him', 'Sentado na prancha, um surfista de cabelo azul bate na água com as duas mãos, e ela voa em volta dele')],
    ['cool', L('Cool', 'Tranquilo'), L('Sitting on his board, a surfer in an orange wetsuit opens his hands and shrugs', 'Sentado na prancha, um surfista de roupa laranja abre as mãos e dá de ombros')],
    ['clown', L('Clown', 'Palhaço'), L('Sitting on his board, a heavy surfer with a white beard and a yellow shirt dances with his arms in the air', 'Sentado na prancha, um surfista pesado de barba branca e camiseta amarela dança com os braços no ar')],
  ];
  const COUNTRIES = { br: L('Brazil', 'Brasil'), us: L('United States', 'Estados Unidos'), pt: 'Portugal' };
  const BEACHES = [
    ['nazare', 'Nazaré', 'pt', L('Praia do Norte, Portugal, seen from the fort, behind the crowd. Only big waves come in, and more than half are giants of 6 to 8 metres.', 'Praia do Norte, Portugal, vista do forte, atrás da torcida. Só entra onda grande, e mais da metade são gigantes de 6 a 8 metros.')],
    ['ze-pequeno', 'Zé Pequeno', 'br', L('Invented, and very Brazilian. Palms, straw bars, a lighthouse on the rocks and a village with its church.', 'Inventada, e bem brasileira. Coqueiro, quiosque de palha, farol na pedra e vila com igreja.')],
    ['pipeline', 'Pipeline', 'us', L('The real one, on the North Shore of Oahu. Nothing under 2.5 metres comes in, and almost one wave in three is a giant.', 'A de verdade, no North Shore de Oahu. Não entra nada abaixo de 2,5 metros, e quase uma em cada três é gigante.')],
    ['cacimba-do-padre', 'Cacimba do Padre', 'br', L('Fernando de Noronha. The Dois Irmãos in the sea, Morro do Pico behind, black lava between you and the wave.', 'Fernando de Noronha. Os Dois Irmãos no mar, o Morro do Pico atrás e pedra preta entre você e a onda.')],
  ];

  const moves = MOVES_OF_THE_GAME[lang],
    first = 'air360',
    sheet = move => {
      // the point of the arrow needs an id of its own, or a hidden drawing takes it away from the others
      const ownTip = (drawing, hands) => drawing.replaceAll('moves-tip', `tip-${move.id}-${hands}`);
      const drawing = move.thumbDrawing ? `<div class="for-keys">${ownTip(move.drawing, 'keys')}</div><div class="for-thumbs">${ownTip(move.thumbDrawing, 'thumbs')}</div>` : ownTip(move.drawing, 'both'),
        film = CLIP_OF_MOVE[move.id];
      return `<article class="move-sheet" id="move-${move.id}" role="tabpanel" aria-labelledby="pick-${move.id}"${move.id === first ? '' : ' hidden'}>
        <div class="move-views${film ? '' : ' only-drawing'}"><div class="move-drawing">${drawing}</div>${film ? clip(film, `${move.name}: ${move.what}`) : ''}</div>
        <h3 class="strip">${move.name}<small>${move.what}</small></h3>
        <ol class="move-steps">${move.steps.map((step, i) => `<li><span><i>${i + 1}</i>${key(step.key)}${step.act === 'let' ? `<em>${L('let go', 'solte')}</em>` : ''}</span>${step.words}</li>`).join('')}</ol>
      </article>`;
    };

  const SKIES = [
    ['golden', L('Golden hour', 'Fim de tarde')],
    ['sunset', L('Sunset', 'Pôr do sol')],
    ['dusk', L('Dusk', 'Anoitecer')],
    ['night', L('Night', 'Noite')],
    ['rain', L('Heavy rain', 'Chuva forte')],
  ];

  // the boards of the game, in its order and with its names. A new one is one more line and its two pictures
  const BOARDS = [
    ['yellow-nose', L('Yellow nose', 'Bico amarelo')],
    ['brazil', L('Brazil', 'Brasil')],
    ['sea', L('Sea', 'Mar')],
    ['sunset', L('Sunset', 'Pôr do sol')],
    ['hand-painted', L('Hand-painted', 'Grafismo')],
    ['two-colours', L('Two colours', 'Duas cores')],
  ];

  const SIZES = [
    [L('Small', 'Pequena'), '1.2–2 m'],
    [L('Medium', 'Média'), '2–3.5 m'],
    [L('Big', 'Grande'), '3.5–5 m'],
    [L('Giant', 'Gigante'), '6–8 m'],
  ].map(([name, size]) => [name, pt ? size.replaceAll('.', ',') : size]);

  const WORTH = [
    [L('Barrel or pigdog of 8 s', 'Tubo ou pigdog de 8 s'), 9.5],
    [L('Barrel or pigdog of 5 s', 'Tubo ou pigdog de 5 s'), 8.4],
    [L('Air 360', 'Aéreo 360'), 7.6],
    [L('Barrel or pigdog of 3 s', 'Tubo ou pigdog de 3 s'), 6.7],
    [L('Air', 'Aéreo'), 6.4],
    ['360', 5.8],
    [L('Tail slide', 'Rabetada'), 5.2],
    ['Floater', 4.8],
    [L('Off the lip, cutback', 'Batida, cutback'), 4.6],
    [L('Carve', 'Rasgada'), 4.2],
  ];
  const number = x => (pt ? x.toFixed(1).replace('.', ',') : x.toFixed(1));

  const SPACE_KEY = `<kbd>${L('Space', 'Espaço')}</kbd>`,
    BRAKE_KEY = '<kbd>X</kbd>';
  const KEYS = [
    [
      L('In the water', 'Na água'),
      [
        [SPACE_KEY, L('hold to paddle, let go to stand up', 'segure para remar, solte para ficar em pé')],
        [key('left') + key('right'), L('pick your side when the wave comes', 'escolha o lado quando a onda vem')],
      ],
    ],
    [
      L('On the wave', 'Na onda'),
      [
        [key('up') + key('down'), L('climb and drop', 'suba e desça')],
        [key('left') + key('right'), L('tap for balance, hold to turn', 'toque para equilibrar, segure para virar')],
        [SPACE_KEY, L('crouch, and let go to push', 'agache, e solte para dar impulso')],
        [BRAKE_KEY, L('brake with a hand in the water', 'freie com a mão na água')],
      ],
    ],
    [
      L('In the air', 'No ar'),
      [
        [key('left') + key('right'), L('spin', 'gire')],
        [key('down'), L('nose down, to land', 'bico para baixo, para pousar')],
      ],
    ],
  ];

  return `<!doctype html>
<html lang="${pt ? 'pt-BR' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${about}">
<meta name="theme-color" content="#e2483f">
<link rel="canonical" href="${address}">
<link rel="alternate" hreflang="en" href="${PAGE_ADDRESS}">
<link rel="alternate" hreflang="pt" href="${PAGE_ADDRESS}pt/">
<link rel="alternate" hreflang="x-default" href="${PAGE_ADDRESS}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Marola">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${address}">
<meta property="og:image" content="${PAGE_ADDRESS}assets/share/share-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${L('A surfer with a board under the arm in front of a red sunset bay, and the logo of Marola', 'Um surfista com a prancha debaixo do braço diante da baía no pôr do sol, e a marca Marola')}">
<meta property="og:locale" content="${pt ? 'pt_BR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('brand/marola-icon.svg')}" type="image/svg+xml">
<link rel="preload" as="image" href="${asset('title/surfer.webp')}">
<link rel="stylesheet" href="${root}page-style.css">
<script src="${root}page-behaviour.js" defer></script>
<script src="${root}page-visits.js" type="module"></script>
</head>
<body>
<a class="mobile-notice" href="#phone"><b class="strip">Alpha</b><span class="read-on-computer">${L('Mobile mode is being optimized.', 'O modo mobile está sendo otimizado.')}</span><span class="read-on-phone">${L('Still being optimized on phones.', 'No celular ainda está sendo otimizado.')} <em>${L('On a computer it\'s already at 100%.', 'No computador já está 100%.')}</em></span></a>
<header class="cover">
  <div class="cover-bay"><img src="${asset('title/bay.webp')}" alt=""></div>
  <div class="cover-surfer"><img src="${asset('title/surfer.webp')}" alt=""></div>
  <h1 class="cover-logo"><img src="${asset('brand/marola.svg')}" alt="Marola"></h1>
  <div class="cover-phone"><a class="phone-entry" href="${GAME_ADDRESS}"><img src="${asset('brand/home-screen-icon.svg')}" alt="" width="512" height="512"><span>${L('Play', 'Jogar')}<small>${L('full screen', 'em tela cheia')}</small></span></a>
  ${askAddress('mobile-ready-cover', `<label for="mobile-ready-cover-email">${mobileReady}</label>`, '', mobileNoted)}</div>
  <nav class="cover-menu" aria-label="${L('Menu', 'Menu')}">
    <a class="cover-play" href="${GAME_ADDRESS}">${L('Play', 'Jogar')}</a>
    ${MENU.map(([id, words]) => `<a href="#${id}">${words}</a>`).join('\n    ')}
  </nav>
  <div class="cover-corner">
    ${coffee('corner-button', `<span class="long">${coffeeWords}</span><span class="short" aria-hidden="true">${L('Coffee', 'Café')}</span>`)}
    ${whatsApp('corner-button', L('WhatsApp it', 'Manda no zap'))}
    <a class="corner-button" href="${pt ? '../' : 'pt/'}" hreflang="${pt ? 'en' : 'pt'}" lang="${pt ? 'en' : 'pt-BR'}">${pt ? 'English' : 'Português'}</a>
  </div>
</header>

<main>
<section class="wave" id="wave">
  <div class="band-title"><h2>${L('Nazaré. No small waves here.', 'Nazaré. Aqui não entra onda pequena.')}</h2>
  <p>${L('Praia do Norte at the end of the day, seen from the fort, behind the crowd. A pigdog, an air, a floater and an air 360, all on the same wave: 8.9.', 'Praia do Norte no fim de tarde, vista do forte, atrás da torcida. Pigdog, aéreo, floater e aéreo 360, tudo na mesma onda: 8,9.')}</p></div>
  ${clip('nazare-dusk', L('A wave at Nazaré at sunset, seen from the fort, behind the crowd and the red lighthouse. The whole wave from side to side: a surfer in red goes into the barrel and comes out, flies over the crest, floats over the foam and spins in the air, and 8.9 falls on the screen', 'Uma onda em Nazaré no pôr do sol, vista do forte, atrás da torcida e do farol vermelho. A onda inteira, de ponta a ponta: um surfista de vermelho entra no tubo e sai, voa por cima da crista, passa flutuando por cima da espuma, gira no ar, e o 8,9 cai na tela'), 'wide')}
  ${play(L('Drop in', 'Desce essa'), 'large', '?beach=nazare')}
</section>
${askAddress('next-waves', `<h3><label for="next-waves-email">${L('I want to know more about the next waves', 'Quero saber mais das próximas ondas')}</label></h3>`)}

<section class="reasons" id="why">
  <h2>${L('There is no trick button.', 'Não existe botão de manobra.')} <em>${L('The wave is in charge.', 'Quem manda é a onda.')}</em></h2>
  ${REASONS.map(([film, head, words, seen]) => `<article class="reason">${clip(film, seen, 'framed')}<div><h3>${head}</h3><p>${words}</p></div></article>`).join('\n  ')}
</section>

<section class="phone-page" id="phone">
  <h2>${L('In your pocket', 'No seu bolso')}</h2>
  <p class="lead">${L('No shop, no download. On an Android, press Play. On an iPhone, put the icon on your Home Screen.', 'Sem loja, sem baixar nada. No Android, é só apertar JOGAR. No iPhone, põe o ícone na Tela de Início.')}</p>
  ${askAddress('mobile-ready', `<b class="strip">Alpha</b>
      <p>${L('It still stutters, for real.', 'Ainda engasga mesmo.')}</p>
      <h3><label for="mobile-ready-email">${mobileReady}</label></h3>`, '', mobileNoted)}
  <div class="phones">${[
    [`phone-${lang}`, L('An off the lip on a phone held sideways, with the directions on the left, two buttons on the right, and the board with the level above them', 'Uma batida num celular deitado, com as direções à esquerda, dois botões à direita e, acima deles, a prancha com o nível'), 1688, 780],
    [`first-wave-paddle-${lang}`, L('The first wave on a phone: he paddles, the wave rises behind him, and one hint says what to hold', 'A primeira onda no celular: ele rema, a onda sobe atrás dele, e uma dica diz o que segurar'), 1000, 462],
    [`first-wave-barrel-${lang}`, L('In the barrel on the first wave, on a phone: 1.8 seconds, and the hint to race out', 'Dentro do tubo na primeira onda, no celular: 1,8 segundo, e a dica de correr para a saída'), 1000, 462],
  ].map(([name, words, width, height]) => `<div class="phone">${picture(`pictures/${name}.webp`, words, width, height)}</div>`).join('')}</div>
  <dl class="thumbs">
    <div><dt>${touchControl('directions')}${L('Left thumb', 'Polegar esquerdo')}</dt><dd>${L('the directions: slide it round to climb, drop, turn and spin', 'as direções: deslize para subir, descer, virar e girar')}</dd></div>
    <div><dt>${touchControl('big-button-paddle')}${touchControl('big-button-wave')}${L('Big button', 'Botão grande')}</dt><dd>${L('hold to paddle, let go to stand up; on the wave, crouch and push', 'segure para remar, solte para ficar em pé; na onda, agache e dê impulso')}</dd></div>
    <div><dt>${touchControl('hand-button')}${L('The hand', 'A mão')}</dt><dd>${L('brakes in the water, to wait for the barrel', 'freia na água, para esperar o tubo')}</dd></div>
  </dl>
  <div class="keyboard for-keys" id="controls">
    <h3>${L('And with a keyboard', 'E no teclado')}</h3>
    <div class="frame key-table">${KEYS.map(([where, rows]) => `<div><h3 class="strip">${where}</h3><dl>${rows.map(([keys, words]) => `<div><dt>${keys}</dt><dd>${words}</dd></div>`).join('')}</dl></div>`).join('')}</div>
  </div>
  ${play(L('Play now', 'Jogar agora'), 'large')}
</section>

<section class="beaches" id="beaches">
  <h2>${L('Pick your beach', 'Escolha sua praia')}</h2>
  <div class="beach-cards">${BEACHES.map(([slug, name, country, words]) => `<article class="frame beach">${pictureOrSquare(`beaches/${slug}.webp`, name, 800, 450)}<h3>${name}<svg class="flag" viewBox="0 0 30 20" preserveAspectRatio="none" role="img" aria-label="${COUNTRIES[country]}">${FLAGS[country]}</svg></h3><p>${words}</p></article>`).join('')}</div>
  ${askAddress('next-beach', `<h3>${L('A new beach is coming.', 'Vem praia nova aí.')}</h3>
      <p>${L('Leave your email and I\'ll tell you the day it opens.', 'Deixe seu email e eu te aviso no dia em que ela abrir.')}</p>
      <label class="unseen" for="next-beach-email">${L('Your email', 'Seu email')}</label>`, L('One email per beach. Nothing else.', 'Um email por praia. Mais nada.'))}
</section>

<section class="skies" id="sky">
  <h2>${L('Choose the hour', 'Escolha a hora')}</h2>
  <div class="frame sky-view">${SKIES.map(([name, words], i) => `<img src="${asset(`pictures/sky-${name}.webp`)}" alt="${words}" width="960" height="540" loading="lazy" decoding="async" data-sky="${name}"${name === 'sunset' ? '' : ' hidden'}>`).join('')}</div>
  <div class="sky-choice" role="group" aria-label="${L('Hour and weather', 'Hora e tempo')}">${SKIES.map(([name, words]) => `<button type="button" data-pick-sky="${name}" aria-pressed="${name === 'sunset'}">${words}</button>`).join('')}</div>
</section>

<section class="surfer" id="surfer">
  <h2>${L('Make him yours', 'O surfista é você')}</h2>
  <div class="frame surfer-maker"><picture><source media="(max-width: 700px)" srcset="${asset(`pictures/surfer-maker-${lang}-upright.webp`)}" width="780" height="1400">${picture(`pictures/surfer-maker-${lang}.webp`, L('The screen of the game where you make your surfer: temperament, skin, hair, beard, moustache, shirt, shorts, tattoo, weight and height, and beside it a man with blue hair and yellow shorts on the beach, his hand on his board', 'A tela do jogo em que você monta o seu surfista: gênio, pele, cabelo, barba, bigode, camisa, bermuda, tatuagem, peso e altura, e ao lado um homem de cabelo azul e bermuda amarela na praia, com a mão na prancha'), 1600, 900)}</picture></div>
  <div class="beach-cards tempers">${TEMPERS.map(([slug, name, seen]) => `<article class="frame beach name-only">${picture(`pictures/temper-${slug}.webp`, seen, 800, 600)}<h3>${name}</h3></article>`).join('')}</div>
</section>

<section class="boards" id="boards">
  <h2>${L('Pick your board', 'A prancha é sua')}</h2>
  <div class="frame board-view">
    ${BOARDS.map(([name, words]) => `<img src="${asset(`pictures/with-board-${name}.webp`)}" alt="${L('A surfer with blue hair on the beach, his hand on a board that stands in the sand', 'Um surfista de cabelo azul na praia, com a mão numa prancha enterrada na areia')}: ${words}" width="1600" height="900" loading="lazy" decoding="async" data-board="${name}"${name === 'brazil' ? '' : ' hidden'}>`).join('')}
    <div class="board-choice" role="group" aria-label="${L('Boards', 'Pranchas')}">${BOARDS.map(([name, words]) => `<button type="button" data-pick-board="${name}" aria-pressed="${name === 'brazil'}"><img src="${asset(`pictures/board-${name}.webp`)}" alt="" width="560" height="176" loading="lazy" decoding="async"><span>${words}</span></button>`).join('')}</div>
  </div>
</section>

<section class="giant" id="giant">
  ${clip('giant', L('A surfer drops down a wall of water several times his height', 'Um surfista desce uma parede de água várias vezes maior que ele'), 'behind')}
  <div class="giant-words">
    <h2>${L('Then the horn blows.', 'Aí toca a buzina.')}</h2>
    <p>${L('A giant is coming, up to 8 metres. You have 8 seconds to paddle for it, or to let it pass.', 'Vem uma gigante, de até 8 metros. Você tem 8 segundos para remar nela, ou deixar passar.')}</p>
    <dl class="sizes">${SIZES.map(([name, size]) => `<div><dt>${name}</dt><dd>${size}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="moves" id="moves">
  <h2>${L('Moves', 'Manobras')}</h2>
  <p class="lead">${L('Eleven of them, and none has its own button. In the game you can watch each one and practise it, step by step.', 'São onze, e nenhuma tem botão próprio. No jogo você vê cada uma e treina passo a passo.')}</p>
  <div class="moves-page">
    <div class="frame move-list" role="tablist" aria-label="${L('Moves', 'Manobras')}">${moves.map((move, i) => `<button type="button" role="tab" id="pick-${move.id}" aria-controls="move-${move.id}" aria-selected="${move.id === first}"${move.id === first ? '' : ' tabindex="-1"'}><i>${i + 1}</i>${move.name}</button>`).join('')}</div>
    <div class="frame move-sheets">${moves.map(sheet).join('\n')}</div>
  </div>
</section>

<section class="mark" id="mark">
  <h2>${L('Then the mark falls', 'E cai a nota')}</h2>
  <div class="mark-page">
    <div>${clip('nine-seven', L('The end of a wave: an off the lip, a kickout, and 9.7 falls on the screen', 'O fim de uma onda: uma batida, uma saída por cima, e o 9,7 cai na tela'), 'framed')}
    <p class="mark-words">${L('4.7 metres at Cacimba do Padre, seven seconds in the barrel: 9.7.', '4,7 metros na Cacimba do Padre, sete segundos de tubo: 9,7.')}</p></div>
    <div><p class="lead">${L('From 0 to 10, after what surf judges look at. Your best move sets the base, everything else brings you closer to 10. This is what one is worth alone, with all its force:', 'De 0 a 10, pelo que os juízes de surfe olham. A melhor manobra é a base, e o resto te aproxima do 10. Isto é o que cada uma vale sozinha, com toda a força:')}</p>
    <dl class="worth">${WORTH.map(([name, mark]) => `<div style="--worth:${mark / 10}"><dt>${name}</dt><dd>${number(mark)}</dd></div>`).join('')}</dl></div>
  </div>
</section>

<section class="levels" id="levels">
  ${pictureOrSquare('pictures/levels-sea.webp', L('The end of the day at Cacimba do Padre: a wave stands up behind a surfer who paddles for it', 'Fim de tarde na Cacimba do Padre: uma onda se levanta atrás de um surfista que rema para ela'), 1920, 1080)}
  <div class="levels-dare">
    <h2>${L('There are 3 levels.', 'São 3 níveis.')} <em>${L('Don\'t think it\'s easy.', 'Não&nbsp;pense que&nbsp;é&nbsp;moleza.')}</em></h2>
    <p>${L('Waves keep coming, and nobody tells you which is the good one. You have to know the sea.', 'Vem onda o tempo todo, e ninguém te diz qual é a boa. Tem que conhecer o mar.')}</p>
  </div>
  ${levelSign}
  ${play(L('You\'re on', 'Valendo'), 'large')}
</section>

<section class="replay" id="replay">
  <h2>${L('Watch it again on film', 'Reveja em filme')}</h2>
  <p class="lead">${L('A good wave comes back in slow motion, with a camera for each move. Keep the best ones in your gallery. A good fall gets its picture too.', 'Onda boa volta em câmera lenta, com uma câmera para cada manobra. Guarde as melhores na sua galeria. Vaca boa também ganha foto.')}</p>
  <div class="film-strip">${[
    ['replay-barrel', L('A barrel on the strip of film', 'Um tubo na tira de filme')],
    [`replay-choice-${lang}`, L('A floater on film, and over it the words to press: Clip that!', 'Um floater no filme, e em cima dele as palavras para apertar: Clipa isso!')],
    ['replay-wave', L('A wipeout cracks the film in two', 'Uma vaca racha o filme ao meio')],
  ].map(([name, words]) => picture(`pictures/${name}.webp`, words, 960, 540)).join('')}</div>
  <div class="send-wave">
    ${clip(`shared-air-${lang}`, L('The video the game makes to share: a strip of film with the name of the move, the card of Cacimba do Padre, the words "Look at this one!", the surfer in the air, and the logo of Marola', 'O vídeo que o jogo faz para compartilhar: uma tira de filme com o nome da manobra, o cartão da Cacimba do Padre, as palavras "Olha essa!", o surfista no ar e a marca Marola'), 'framed', true)}
    <div><h3>${L('Send your wave', 'Mande a sua onda')}</h3>
    <p class="lead">${L('One press, right after the film: the game makes an upright video of the move, with sound, and it is yours to send. The move also stays in your gallery.', 'Um toque, logo depois do filme: o jogo faz um vídeo da manobra, em pé e com som, e é só mandar. A manobra ainda fica na sua galeria.')}</p></div>
  </div>
</section>

<section class="glitches">
  <h2>${L('Find the', 'Descubra os')} <button type="button" data-glitch="${L('200+ glitches', 'mais de 200 glitches')}" data-found="${L('That was an easy one. More than 199 to go.', 'Esse foi fácil. Faltam mais de 199.')}">${L('200+ glitches', 'mais de 200 glitches')}</button> ${L('scattered all over the game.', 'espalhados pelo jogo.')}</h2>
  <p aria-live="polite">${L('Some are secrets. Some are plain bugs (left in on purpose, lol). The fun is telling which is which.', 'Uns são segredo. Outros são erros mesmo (deixados propositalmente kk). A graça é descobrir qual é qual.')}</p>
</section>

<section class="last-call">
  <h2>${L('Your wave is coming.', 'Sua onda está vindo.')}</h2>
  <p>${L('The first one is a barrel: the game shows you what to press and waits for you. Free, in the browser.', 'A primeira já é um tubo: o jogo mostra o que apertar e espera por você. De graça, no navegador.')}</p>
  ${play(L('Play', 'Jogar'), 'huge')}
  <div class="send-page">
    ${whatsApp('plate', L('WhatsApp it', 'Manda no zap'))}
    <button type="button" class="plain-button" data-share data-title="${title}" data-copied="${L('Link copied', 'Link copiado')}">${L('Share the link', 'Compartilhar o link')}</button>
  </div>
</section>
</main>

<footer>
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
</body>
</html>
`;
}
