// page-markup.mjs — what the page says and in which order, once for both languages.
//
// Does:      gives the HTML of one language. Words stand where they are used: L('English', 'Português').
// Used by:   build-page.mjs.
import { readFileSync } from 'node:fs';
import { GAME_ADDRESS, linkToShare, sharedParts } from './shared-parts.mjs';
import { RELEASES } from './roadmap-entries.mjs';

// the version on the cover is the newest one of the open roadmap, so it changes with it. A correction, the third number, has no row there
// the highest number, not the first entry: a launch may stand below an older one
const GAME_VERSION = RELEASES.map(release => release.version).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0].split('.').slice(0, 2).join('.');
// the news on the cover: the newest release that is a launch, with a picture, and not only a line. The next one takes its place by itself. A phone held upright does not show it, and lazy keeps it from loading the picture
const LAST_LAUNCH = RELEASES.find(release => release.picture);
const MOVES_OF_THE_GAME = JSON.parse(readFileSync(new URL('./moves-of-the-game.json', import.meta.url), 'utf8'));

// the clip of each move, by the name the game gives it. A carve has none: its drawing says it
const CLIP_OF_MOVE = { carve: 'carve', lip: 'off-the-lip', cutback: 'cutback', kick: 'kickout', tail: 'tail-slide', floater: 'floater', barrel: 'barrel', pigdog: 'pigdog', spin: 'spin-360', air: 'air', air360: 'air-360' };

const FLAGS = {
  pt: '<path fill="#d8392b" d="M0 0h30v20H0z"/><path fill="#1e9a52" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="5.6" fill="#ffc53a"/><path fill="#d8392b" stroke="#fff3d6" stroke-width=".9" d="M8.9 6.6h6.2v3.7q0 2.6-3.1 3.9-3.1-1.3-3.1-3.9z"/><path fill="#fff3d6" d="M10.4 8h3.2v2.2q0 1.4-1.6 2.2-1.6-.8-1.6-2.2z"/><circle cx="12" cy="9.9" r=".95" fill="#223a78"/>',
  br: '<path fill="#1e9a52" d="M0 0h30v20H0z"/><path fill="#ffc53a" d="M15 2 27.4 10 15 18 2.6 10z"/><circle cx="15" cy="10" r="4.5" fill="#223a78"/><path fill="none" stroke="#fff3d6" stroke-width="1.3" d="M10.8 8.9q4.9-.9 8.3 2.6"/>',
  us: `<path fill="#fff3d6" d="M0 0h30v20H0z"/>${[0, 1, 2, 3].map(i => `<path fill="#d8392b" d="M0 ${((i * 40) / 7).toFixed(2)}h30v2.86H0z"/>`).join('')}<path fill="#223a78" d="M0 0h13v11.43H0z"/>${[2.6, 6.5, 10.4].flatMap(x => [2.7, 5.7, 8.7].map(y => `<circle cx="${x}" cy="${y}" r=".95" fill="#fff3d6"/>`)).join('')}`,
};
// the form "Marola landing - próxima praia" at Google Forms: who sends his address to it stands among its answers, and only the author sees them. Public by nature, it can only add somebody
const ADDRESS_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfV07ZxuKO3R3lZuYY7OKc-yj_2GQ44RfMMrWESOIrO5FJuIg/formResponse',
  ADDRESS_QUESTION = 'entry.1199842890';
const ARROW_TURN = { up: 0, right: 90, down: 180, left: 270 };
const arrow = way => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.5M6 11l6-6 6 6" transform="rotate(${ARROW_TURN[way]} 12 12)"/></svg>`;

export function pageMarkup(lang) {
  const { pt, L, asset, play, head, mobileNotice, corner, whatsApp, addressForm, lastCall, footer } = sharedParts(lang),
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

  // who wants to hear of something leaves his address. The words on the left hold the label of the field
  const askAddress = (subject, words, promise = '', worked = L('Got it. I\'ll tell you.', 'Anotado. Eu te aviso.')) =>
    addressForm({ subject, form: ADDRESS_FORM, question: ADDRESS_QUESTION, words, button: L('Tell me', 'Me avisa'), worked, promise });

  // the field for who waits for the mobile mode, on the cover of a phone and in the part of the phone
  const mobileReady = L('I\'ll tell you when it\'s at 100% on phones.', 'Te aviso quando chegar a 100% no celular.'),
    mobileNoted = L('Got it.', 'Anotado.');

  // the sign of the level, drawn as in the game: in a board a wave runs towards the ball that holds the number. page-behaviour.js lets it run; until then he stands on the last level
  const LEVEL_BOARD = 'M4 36C30 17 84 13 150 14L232 17L232 55L150 58C84 59 30 55 4 36Z',
    LEVEL_DROPS = [[-46, -14, 5], [-37, -35, 3.5], [-15, -46, 4.5], [11, -47, 3], [33, -38, 4.5], [46, -16, 3], [47, 13, 3.5]],
    levelSign = `<svg class="level-sign last" viewBox="-4 -14 304 108" role="img" aria-label="${L('The sign of the level in the game: a board in which a wave comes in, and at its end the number', 'O sinal de nível do jogo: uma prancha em que uma onda vem vindo e, na ponta, o número')}">
    <defs><clipPath id="level-board"><path d="${LEVEL_BOARD}"/></clipPath><linearGradient id="level-water" gradientUnits="userSpaceOnUse" x1="0" y1="14" x2="0" y2="58"><stop offset="0" stop-color="#18c6aa"/><stop offset="1" stop-color="#028f8b"/></linearGradient></defs>
    <g transform="translate(0 10)"><path class="level-under" d="${LEVEL_BOARD}"/><g clip-path="url(#level-board)"><g class="level-wave" transform="translate(262 0)"><path d="M-300 70V31L-96 32C-66 33-44 32-24 25C-14 20-4 17 5 21C13 25 14 33 8 37C9 31 3 28-2 31C-8 36-5 48 10 70Z" fill="url(#level-water)"/><path class="level-crest" d="M-24 25C-14 20-4 17 5 21C13 25 14 33 8 37"/></g><rect class="level-rest" x="0" y="8" width="240" height="62" fill="url(#level-water)"/><path class="level-part" d="M78 8V64M146 8V64"/></g><path class="level-edge" d="${LEVEL_BOARD}"/></g>
    <g transform="translate(246 46)">${LEVEL_DROPS.map(([x, y, size]) => `<circle class="level-drop" cx="${x}" cy="${y}" r="${size}"/>`).join('')}</g>
    <g class="level-round"><circle class="level-ball" cx="246" cy="46" r="34"/><text class="level-word" x="245" y="34">${L('Level', 'Nível')}</text><text class="level-number" x="243" y="69">3</text></g></svg>`;

  // the wave of the film above it, as the game writes it into the link of a shared video. The game does open with this challenge
  const CHALLENGE = '/?beach=cacimba-do-padre&challengeMove=Pigdog%207.9%20s&challengePoints=554';

  // in the order of the page
  const MENU = [
    ['challenge', L('Challenge', 'Desafio')],
    ['phone', L('On your phone', 'No celular')],
    ['learn', L('Learn to surf', 'Aprender a surfar')],
    ['beaches', L('Beaches', 'Praias')],
    ['surfer', L('Surfer', 'Surfista')],
    ['giant', L('The giant', 'A gigante')],
    ['moves', L('Moves', 'Manobras')],
    ['mark', L('Your mark', 'Sua nota')],
  ];

  const REASONS = [
    [
      'air-360',
      L('The wave is in your fingers.', 'A onda na ponta dos dedos.'),
      L(
        'Four directions, one button and a brake. Drop straight, turn at the foot, and she throws you back up. The spin goes on for as long as you hold it.',
        'Quatro direções, um botão e um freio. Desça reto, vire no pé, e ela te joga para cima. O giro dura enquanto você segurar.',
      ),
      L('An air 360 in front of Morro do Pico', 'Um aéreo 360 na frente do Morro do Pico'),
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
      L('A blonde woman comes out of a barrel of more than five seconds', 'Uma mulher loira sai de um tubo de mais de cinco segundos'),
    ],
  ];

  // how he takes it, in the pictures of the reactions that each temper has in the game
  const TEMPERS = [
    ['hot-headed', L('Hot-headed', 'Esquentado'), L('Sitting on her board, a woman with pink hair slaps the water with both hands, and it flies up around her', 'Sentada na prancha, uma mulher de cabelo rosa bate na água com as duas mãos, e ela voa em volta dela')],
    ['cool', L('Cool', 'Tranquilo'), L('Sitting on his board, a man with an afro opens his hands and shrugs', 'Sentado na prancha, um homem de black power abre as mãos e dá de ombros')],
    ['clown', L('Clown', 'Palhaço'), L('Sitting on his board, a heavy surfer with a white beard and a yellow shirt dances with his arms in the air', 'Sentado na prancha, um surfista pesado de barba branca e camiseta amarela dança com os braços no ar')],
  ];
  const COUNTRIES = { br: L('Brazil', 'Brasil'), us: L('United States', 'Estados Unidos'), pt: 'Portugal' };
  const BEACHES = [
    ['nazare', 'Nazaré', 'pt', L('The biggest waves ever surfed were surfed here. The sea turns into a mountain, and the crowd at the fort holds its breath. Paddle if you dare.', 'As maiores ondas já surfadas no mundo foram aqui. O mar vira montanha, e a torcida no forte prende a respiração. Rema quem tem coragem.')],
    ['pipeline', 'Pipeline', 'us', L('The most famous barrel in the world. Heavy, hollow, over a shallow reef. This is where surfing made its legends. Go in, disappear, and come out to tell the tale.', 'O tubo mais famoso do mundo. Pesado, oco, em cima de um recife raso. Foi aqui que o surfe fez suas lendas. Entre, suma lá dentro e saia para contar.')],
    ['cacimba-do-padre', 'Cacimba do Padre', 'br', L('The barrel every Brazilian surfer dreams of. Warm, clear water, the wind holding the wave open, and an island in the middle of the Atlantic all around you.', 'O tubo com que todo surfista brasileiro sonha. Água quente e clara, o terral segurando a onda aberta e uma ilha no meio do Atlântico em volta de você.')],
    ['itauna', 'Itaúna', 'br', L('They call it the Maracanã of surfing. The world tour stops here, and the sand becomes a grandstand. A strong wave, made for big moves. Go and bring the crowd to its feet.', 'O Maracanã do surfe. É aqui que o mundial para no Brasil e a areia vira arquibancada. Onda forte, feita para manobra grande. Vai lá levantar a galera.')],
    ['arpoador', 'Arpoador', 'br', L('Surfing in Rio was born here. Late in the day the rock fills up, and the crowd applauds the sunset. Now imagine them applauding your wave.', 'O surfe carioca nasceu aqui. No fim da tarde a pedra enche, e a galera aplaude o pôr do sol. Agora imagina aplaudirem a sua onda.')],
  ];

  // the one that is being made, a line like those above: grey until it is in the game. Then its line goes up into BEACHES, and here stands null
  const NEXT_BEACH = null;
  const beachCard = ([slug, name, country, words], coming = '') => `<article class="frame beach${coming && ' coming'}">${coming && `<b class="strip">${coming}</b>`}${pictureOrSquare(`beaches/${slug}.webp`, name, 800, 450)}<h3>${name}<svg class="flag" viewBox="0 0 30 20" preserveAspectRatio="none" role="img" aria-label="${COUNTRIES[country]}">${FLAGS[country]}</svg></h3><p>${words}</p></article>`;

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


  return `${head({ title, about, firstPicture: 'title/surfer.webp', scripts: ['page-behaviour.js', 'page-panels.js', 'page-address.js'] })}<body>
${mobileNotice}
<header class="cover">
  <div class="cover-bay"><img src="${asset('title/bay.webp')}" alt=""></div>
  <div class="cover-surfer"><img src="${asset('title/surfer.webp')}" alt=""></div>
  <h1 class="cover-logo"><img src="${asset('brand/marola.svg')}" alt="Marola"> <span class="cover-version">${L('Version', 'Versão')} ${GAME_VERSION}</span></h1>
  <div class="cover-phone"><a class="phone-entry" href="${GAME_ADDRESS}"><img src="${asset('brand/home-screen-icon.svg')}" alt="" width="512" height="512"><span>${L('Play', 'Jogar')}<small>${L('full screen', 'em tela cheia')}</small></span></a>
  ${askAddress('mobile-ready-cover', `<label for="mobile-ready-cover-email">${mobileReady}</label>`, '', mobileNoted)}</div>
  <nav class="cover-menu" aria-label="${L('Menu', 'Menu')}">
    <a class="cover-play" href="${GAME_ADDRESS}">${L('Play', 'Jogar')}</a>
    ${MENU.map(([id, words]) => `<a href="#${id}">${words}</a>`).join('\n    ')}
    <a class="menu-roadmap" href="roadmap/">${L('Surf report', 'Boletim')}</a>
  </nav>
  <a class="cover-launch" href="${GAME_ADDRESS}${LAST_LAUNCH.opens}"><span class="cover-launch-scene"><img src="${asset(LAST_LAUNCH.picture.file)}" alt="${L(...LAST_LAUNCH.picture.words)}" loading="lazy"><span class="cover-launch-new">${L('Just landed', 'Acabou de chegar')}</span><span class="cover-launch-headline">${L(...LAST_LAUNCH.headline)}</span></span><span class="cover-launch-way">${L(...LAST_LAUNCH.button)}<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M0 0h6l6 8-6 8H0l6-8zM8 0h6l6 8-6 8H8l6-8z"/></svg></span></a>
${corner(`    <a class="corner-button corner-roadmap" href="roadmap/">${L('<span class="long">Surf </span>report', 'Boletim')}</a>\n`)}</header>

<main>
<section class="wave" id="wave">
  <div class="band-title"><h2>${L('Nazaré. No small waves here.', 'Nazaré. Aqui não entra onda pequena.')}</h2>
  <p>${L('Praia do Norte at the end of the day, 7.6 metres. A tail slide, seven off the lips and a tube that spits, all on the same wave: 7.0.', 'Praia do Norte no fim de tarde, 7,6 metros. Tail slide, sete batidas e um tubo que cospe, tudo na mesma onda: 7,0.')}</p></div>
  ${clip('nazare-dusk', L('A giant wave at Nazaré at sunset. The whole wave from side to side: a woman in red with an afro, on a board with the flag of Brazil, throws the tail out and hits the lip again and again, the tube behind her blows out a cloud of mist, she leaves over the top, and 7.0 falls on the screen', 'Uma onda gigante em Nazaré no pôr do sol. A onda inteira, de ponta a ponta: uma mulher de vermelho e black power, numa prancha com a bandeira do Brasil, joga a rabeta e bate na crista várias vezes, o tubo atrás dela cospe uma nuvem de névoa, ela sai por cima da onda, e o 7,0 cai na tela'), 'wide')}
  ${play(L('Drop in', 'Desce essa'), 'large', '?beach=nazare')}
</section>
${askAddress('next-waves', `<h3><label for="next-waves-email">${L('I want to know more about the next waves', 'Quero saber mais das próximas ondas')}</label></h3>`)}

<section class="challenge" id="challenge">
  <h2>${L('Challenge a friend.', 'Desafie alguém.')} <em>${L('Can you beat it?', 'Faz melhor?')}</em></h2>
  <div class="challenge-body">
    ${clip(`shared-pigdog-${lang}`, L('The video the game makes to share: a strip of film with the name of the move, the card of Cacimba do Padre, a surfer in the barrel, and the logo of Marola', 'O vídeo que o jogo faz para compartilhar: uma tira de filme com o nome da manobra, o cartão da Cacimba do Padre, uma surfista no tubo e a marca Marola'), 'framed', true)}
    <ol class="challenge-steps">
      <li><div><h3>${L('Send your wave', 'Mande a sua onda')}</h3><p>${L('One press after the film, and the video goes with a link. It holds the beach and your points.', 'Um toque depois do filme, e o vídeo vai com um link. Nele vão a praia e os seus pontos.')}</p></div></li>
      <li><div><h3>${L('Your friend has to beat it', 'Quem recebe tem que bater')}</h3><p>${L('The game opens on that beach, with the number on the cover.', 'O jogo abre naquela praia, com o número na capa.')}</p></div>${picture(`pictures/challenge-cover-${lang}.webp`, L('The cover of the game, and beside Play a yellow plate: Beat +554 at Cacimba do Padre', 'A capa do jogo e, ao lado de Jogar, uma placa amarela: Bata +554 em Cacimba do Padre'), 960, 540)}</li>
      <li><div><h3>${L('Then it comes back to you', 'Aí volta para você')}</h3><p>${L('Whoever beats it sends the next one.', 'Quem bate manda o próximo.')}</p></div>${picture(`pictures/challenge-beaten-${lang}.webp`, L('On the wave the game shouts: You beat it!', 'Na onda o jogo grita: Bateu o desafio!'), 960, 540)}</li>
    </ol>
  </div>
  <div class="challenge-calls">${play(L('Beat +554', 'Bata +554'), 'large', CHALLENGE)}${whatsApp('plate large', L('Challenge on WhatsApp', 'Desafie no zap'), { way: 'whatsapp-challenge', message: `${L('Pigdog 7.9 s at Cacimba do Padre: +554. Can you beat it?', 'Pigdog 7,9 s em Cacimba do Padre: +554. Faz melhor?')} ${linkToShare(GAME_ADDRESS + CHALLENGE, 'whatsapp', 'challenge')}` })}</div>
</section>

<section class="reasons" id="why">
  <h2>${L('There is no trick button.', 'Não existe botão de manobra.')} <em>${L('The wave is in charge.', 'Quem manda é a onda.')}</em></h2>
  ${REASONS.map(([film, head, words, seen]) => `<article class="reason">${clip(film, seen, 'framed')}<div><h3>${head}</h3><p>${words}</p></div></article>`).join('\n  ')}
</section>

<section class="phone-page" id="phone">
  <h2>${L('In your pocket', 'No seu bolso')}</h2>
  <p class="lead">${L('No shop, no download. On an Android, press Play. On an iPhone, put the icon on your Home Screen.', 'Sem loja, sem baixar nada. No Android, é só apertar JOGAR. No iPhone, põe o ícone na Tela de Início.')}</p>
  ${askAddress('mobile-ready', `<b class="strip">Beta</b>
      <h3><label for="mobile-ready-email">${mobileReady}</label></h3>`, '', mobileNoted)}
  <div class="phones">${[
    [`phone-${lang}`, L('An off the lip on a phone held sideways, with the directions on the left, two buttons on the right, and the board with the level above them', 'Uma batida num celular deitado, com as direções à esquerda, dois botões à direita e, acima deles, a prancha com o nível'), 1688, 780],
    [`lesson-drop-${lang}`, L('A lesson on a phone: she rides, and the game stops at the key that is due', 'Uma aula no celular: ela surfa, e o jogo para no comando da vez'), 1000, 462],
    [`lesson-try-${lang}`, L('After the lesson the game asks: Want to try?', 'Depois da aula o jogo pergunta: Quer tentar?'), 1000, 462],
  ].map(([name, words, width, height]) => `<div class="phone">${picture(`pictures/${name}.webp`, words, width, height)}</div>`).join('')}</div>
  <dl class="thumbs">
    <div><dt>${touchControl('directions')}${L('Left thumb', 'Polegar esquerdo')}</dt><dd>${L('the directions: slide it round to climb, drop, turn and spin', 'as direções: deslize para subir, descer, virar e girar')}</dd></div>
    <div><dt>${touchControl('big-button-paddle')}${touchControl('big-button-wave')}${L('Big button', 'Botão grande')}</dt><dd>${L('hold to paddle, let go to stand up; on the wave, crouch and push', 'segure para remar, solte para ficar em pé; na onda, agache e dê impulso')}</dd></div>
    <div><dt>${touchControl('hand-button')}${L('The hand', 'A mão')}</dt><dd>${L('brakes in the water, to wait for the barrel', 'freia na água, para esperar o tubo')}</dd></div>
  </dl>
  <p class="left-hand"><svg viewBox="0 0 76 48" aria-hidden="true"><rect class="left-hand-phone" x="5" y="17" width="66" height="28" rx="5"/><circle class="left-hand-button" cx="19" cy="31" r="7"/><circle class="left-hand-pad" cx="57" cy="31" r="7"/><path class="left-hand-swap" d="M24 9H53M46 3L54 9 46 15M30 3L22 9 30 15"/></svg><span><b>${L('Left-handed?', 'Canhoto?')}</b> ${L('Swap the sides in the settings of the game.', 'Troque os lados nos ajustes do jogo.')}</span></p>
  ${play(L('Play now', 'Jogar agora'), 'large')}
</section>

<section class="learn" id="learn">
  <h2>${L('Learn to surf.', 'Aprenda a surfar.')} <em>${L('All of it, or only what you want.', 'Tudo, ou só o que você quiser.')}</em></h2>
  <p class="lead">${L('From finding the right wave to flying off her. The game shows you first, stops at every key and asks: want to try?', 'De achar a onda certa a voar com ela. O jogo mostra primeiro, para em cada comando e pergunta: quer tentar?')}</p>
  <div class="frame lesson-menu">${picture(`pictures/lesson-menu-${lang}.webp`, L('The menu of the lessons over the sea: learn everything, find the right wave, paddle and stand up, drop in right, climb, hit the lip and fly, leave the wave, or just surf', 'O menu das aulas sobre o mar: aprender tudo, achar a onda certa, remar e ficar em pé, descer certo, subir, bater na crista e voar, sair da onda, ou só surfar'), 1280, 720)}</div>
</section>

<section class="beaches" id="beaches">
  <h2>${L('Pick your beach', 'Escolha sua praia')}</h2>
  <div class="beach-cards">${BEACHES.map(beach => beachCard(beach)).join('')}${NEXT_BEACH ? beachCard(NEXT_BEACH, L('Next beach', 'Próxima praia')) : ''}
  ${askAddress('next-beach', `<h3>${L('A new beach is coming.', 'Vem praia nova aí.')}</h3>
      <p>${L('Leave your email and I\'ll tell you the day it opens.', 'Deixe seu email e eu te aviso no dia em que ela abrir.')}</p>
      <label class="unseen" for="next-beach-email">${L('Your email', 'Seu email')}</label>`, L('One email per beach. Nothing else.', 'Um email por praia. Mais nada.'))}</div>
</section>

<section class="skies" id="sky">
  <h2>${L('Choose the hour', 'Escolha a hora')}</h2>
  <div class="frame sky-view">${SKIES.map(([name, words], i) => `<img src="${asset(`pictures/sky-${name}.webp`)}" alt="${words}" width="960" height="540" loading="lazy" decoding="async" data-sky="${name}"${name === 'sunset' ? '' : ' hidden'}>`).join('')}</div>
  <div class="sky-choice" role="group" aria-label="${L('Hour and weather', 'Hora e tempo')}">${SKIES.map(([name, words]) => `<button type="button" data-pick-sky="${name}" aria-pressed="${name === 'sunset'}">${words}</button>`).join('')}</div>
</section>

<section class="surfer" id="surfer">
  <h2>${L('Make it you', 'Dê a sua cara')}</h2>
  <div class="frame surfer-maker"><picture><source media="(max-width: 700px)" srcset="${asset(`pictures/surfer-maker-${lang}-upright.webp`)}" width="780" height="1400">${picture(`pictures/surfer-maker-${lang}.webp`, L('The screen of the game where you make your surfer: man or woman, temperament, skin, hair, clothes, tattoo, ornament, weight and height, and beside it a woman with an afro on the beach, a duck ring round her waist and her hand on a board with the flag of Brazil', 'A tela do jogo em que você monta o seu surfista: homem ou mulher, gênio, pele, cabelo, roupa, tatuagem, ornamento, peso e altura, e ao lado uma mulher de black power na praia, com uma boia de patinho na cintura e a mão numa prancha com a bandeira do Brasil'), 1600, 900)}</picture></div>
  <div class="beach-cards tempers">${TEMPERS.map(([slug, name, seen]) => `<article class="frame beach name-only">${picture(`pictures/temper-${slug}.webp`, seen, 800, 600)}<h3>${name}</h3></article>`).join('')}</div>
</section>

<section class="boards" id="boards">
  <h2>${L('Pick your board', 'A prancha é sua')}</h2>
  <div class="frame board-view">
    ${BOARDS.map(([name, words]) => `<img src="${asset(`pictures/with-board-${name}.webp`)}" alt="${L('A man in a red shirt on the beach, his hand on a board that stands in the sand', 'Um homem de camisa vermelha na praia, com a mão numa prancha enterrada na areia')}: ${words}" width="1600" height="900" loading="lazy" decoding="async" data-board="${name}"${name === 'brazil' ? '' : ' hidden'}>`).join('')}
    <div class="board-choice" role="group" aria-label="${L('Boards', 'Pranchas')}">${BOARDS.map(([name, words]) => `<button type="button" data-pick-board="${name}" aria-pressed="${name === 'brazil'}"><img src="${asset(`pictures/board-${name}.webp`)}" alt="" width="560" height="176" loading="lazy" decoding="async"><span>${words}</span></button>`).join('')}</div>
  </div>
</section>

<section class="giant" id="giant">
  ${clip('eight-surfers', L('Eight surfers, one after the other, on big waves at five beaches: a blonde woman in a barrel, a man with an afro who throws the tail out, a woman with dreadlocks who comes out of a barrel, a man with a shaved head, a woman with pink hair, a man with a grey beard, a man with a red moustache, and a woman in green and yellow who spins in the air on a board with the flag of Brazil', 'Oito surfistas, um depois do outro, em ondas grandes de cinco praias: uma mulher loira no tubo, um homem de black power que joga a rabeta, uma mulher de dreads que sai do tubo, um homem de cabeça raspada, uma mulher de cabelo rosa, um homem de barba grisalha, um homem de bigode ruivo e uma mulher de verde e amarelo que gira no ar numa prancha com a bandeira do Brasil'), 'behind')}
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
    <div>${clip('mark', L('The end of a wave: an off the lip, a leap over the wave under an albatross, a tube that spits, and 9.5 falls on the screen', 'O fim de uma onda: uma batida, uma saída por cima da onda debaixo de um albatroz, um tubo que cospe, e o 9,5 cai na tela'), 'framed')}
    <p class="mark-words">${L('3.8 metres at Pipeline, a barrel of 7.7 seconds and five off the lips: 9.5.', '3,8 metros em Pipeline, um tubo de 7,7 segundos e cinco batidas: 9,5.')}</p></div>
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
    [`replay-choice-${lang}`, L('An air 360 on film at sunset, and over it the words to press: Clip that!', 'Um aéreo 360 no filme, no fim de tarde, e em cima dele as palavras para apertar: Clipa isso!')],
    ['replay-wave', L('A wipeout cracks the film in two', 'Uma vaca racha o filme ao meio')],
  ].map(([name, words]) => picture(`pictures/${name}.webp`, words, 960, 540)).join('')}</div>
</section>

<section class="glitches">
  <h2>${L('Find the', 'Descubra os')} <button type="button" data-glitch="${L('200+ glitches', 'mais de 200 glitches')}" data-found="${L('That was an easy one. More than 199 to go.', 'Esse foi fácil. Faltam mais de 199.')}">${L('200+ glitches', 'mais de 200 glitches')}</button> ${L('scattered all over the game.', 'espalhados pelo jogo.')}</h2>
  <p aria-live="polite">${L('Some are secrets. Some are plain bugs (left in on purpose, lol). The fun is telling which is which.', 'Uns são segredo. Outros são erros mesmo (deixados propositalmente kk). A graça é descobrir qual é qual.')}</p>
</section>

${lastCall(title)}</main>

${footer}</body>
</html>
`;
}
