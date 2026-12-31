// roadmap-markup.mjs — the open roadmap: a low cover, the launches of the game with the newest one on top, one line for each of the other releases, the form for an idea, and the end of the page of the game.
//
// Does:      gives the HTML of one language.
// Does not:  hold what is new: roadmap-entries.mjs.
// Used by:   build-page.mjs.
import { PROPOSALS, RELEASES } from './roadmap-entries.mjs';
import { sharedParts } from './shared-parts.mjs';

// the form "Marola - propostas" at Google Forms: only the author sees its answers. Public by nature, it can only add an idea
const IDEA_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdJ9J-z5p3b8K4ki1LPx3s353eO_Ez41yfHA0t_Ptpnw9IPxA/formResponse',
  IDEA_ADDRESS_QUESTION = 'entry.1883866463',
  IDEA_QUESTION = 'entry.1977519342',
  LONGEST_IDEA = 500, // letters
  LAUNCHES_ON_THE_PAGE = 10;

export function roadmapMarkup(lang) {
  const { L, asset, play, head, corner, addressForm, lastCall, footer } = sharedParts(lang, 'roadmap/'),
    title = L('Marola: surf report', 'Marola: boletim'),
    about = L('What is already in the game, and what may come next.', 'O que já está no jogo e o que pode vir por aí.');

  const dayWords = new Intl.DateTimeFormat(L('en-US', 'pt-BR'), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  // 27 de dez. de 2026 is long for small print
  const smallPrint = ({ version, day }) => `<small class="release-day">${version} · <time datetime="${day}">${dayWords.format(new Date(day)).replaceAll(' de ', ' ').replace('.', '')}</time></small>`;

  const launchPicture = ({ file: files, words }, loading) => {
    // one file for both languages, or one for each
    const file = L(...[files, files].flat());
    return `<picture><source media="(max-width: 700px)" srcset="${asset(file.replace('.webp', '-square.webp'))}"><img src="${asset(file)}" alt="${L(...words)}" loading="${loading}" decoding="async"></picture>`;
  };
  const launchWords = ({ headline, text, button, opens, version, day }, size = '') => `<div class="launch-words">
    <h3>${L(...headline)}</h3>
    <p>${L(...text)}</p>
    ${button ? play(L(...button), size, opens) : ''}
    ${version ? smallPrint({ version, day }) : ''}
  </div>`;

  // a new launch comes in and pushes the last one out: the older ones stay in the entries, but not on the page
  const launches = RELEASES.filter(release => release.headline).slice(0, LAUNCHES_ON_THE_PAGE),
    lines = RELEASES.filter(release => !release.headline),
    [newest, ...earlier] = launches;
  // each launch is a part of the page with a name of its own: page-visits.js counts who saw it and who pressed its button
  const partName = ({ version }) => `release-${version.replaceAll('.', '-')}`;

  return `${head({ title, about, firstPicture: 'title/roadmap-surfer.webp', styles: ['page-style.css', 'roadmap-style.css'] })}<body data-page="roadmap">
<header class="cover roadmap-cover">
  <div class="roadmap-surfer"><img src="${asset('title/roadmap-surfer.webp')}" alt=""></div>
  <a class="roadmap-logo" href="../"><img src="${asset('brand/marola.svg')}" alt="${L('Marola, back to the page of the game', 'Marola, voltar para a página do jogo')}"></a>
  <div class="roadmap-title">
    <h1>${L('Surf report', 'Boletim')}</h1>
    <p>${about}</p>
    ${play(L('Play', 'Jogar'), 'large')}
  </div>
${corner()}</header>

<main>
<section class="newest-launch" id="${partName(newest)}">
  <h2>${L('In the water', 'No mar')}</h2>
  <div class="frame launch-stage">
    <b class="strip">${L('Just in', 'Acabou de chegar')}</b>
    ${launchPicture(newest.picture, 'eager')}
    ${launchWords(newest, 'large')}
  </div>
</section>

${earlier
  .map(
    launch => `<section class="launch" id="${partName(launch)}">
  <div class="frame launch-picture">${launchPicture(launch.picture, 'lazy')}</div>
  ${launchWords(launch)}
</section>`,
  )
  .join('\n\n')}

<section class="other-releases" id="other-releases">
  <h2>${L('And also', 'E ainda')}</h2>
  <ul>
    ${lines.map(({ title, ...release }) => `<li>${L(...title)} ${smallPrint(release)}</li>`).join('\n    ')}
  </ul>
</section>

<section class="proposals" id="proposals">
  <h2>${L('On the horizon', 'No horizonte')}</h2>
  ${PROPOSALS.map(proposal => `<div class="launch"><div class="frame launch-picture"><b class="strip">${L('Coming', 'Vem aí')}</b>${launchPicture(proposal.picture, 'lazy')}</div>${launchWords(proposal)}</div>`).join('')}
  ${addressForm({
    subject: 'proposal',
    form: IDEA_FORM,
    question: IDEA_ADDRESS_QUESTION,
    words: `<h3><label for="proposal-idea">${L('What is Marola missing?', 'O que falta no Marola?')}</label></h3>`,
    idea: `<textarea class="idea-field" id="proposal-idea" name="${IDEA_QUESTION}" rows="4" required maxlength="${LONGEST_IDEA}" placeholder="${L('your idea', 'sua ideia')}" data-wrong="${L('Write your idea first.', 'Escreve a ideia primeiro.')}" aria-describedby="proposal-answer"></textarea>
      `,
    button: L('Send', 'Mandar'),
    worked: L('Got it.', 'Anotado.'),
  })}
</section>

${lastCall(title)}</main>

${footer}</body>
</html>
`;
}
