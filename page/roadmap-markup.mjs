// roadmap-markup.mjs — the open roadmap: a low cover, the table of the releases, the table of the proposals with the form for an idea, and the end of the page of the game.
//
// Does:      gives the HTML of one language.
// Does not:  hold the features: roadmap-entries.mjs.
// Used by:   build-page.mjs.
import { PROPOSALS, RELEASES, STATUS_WORDS } from './roadmap-entries.mjs';
import { sharedParts } from './shared-parts.mjs';

// the form "Marola - propostas" at Google Forms: only the author sees its answers. Public by nature, it can only add an idea
const IDEA_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdJ9J-z5p3b8K4ki1LPx3s353eO_Ez41yfHA0t_Ptpnw9IPxA/formResponse',
  IDEA_ADDRESS_QUESTION = 'entry.1883866463',
  IDEA_QUESTION = 'entry.1977519342',
  LONGEST_IDEA = 500; // letters

export function roadmapMarkup(lang) {
  const { L, asset, play, head, mobileNotice, corner, addressForm, lastCall, footer } = sharedParts(lang, 'roadmap/'),
    title = L('Marola: open roadmap', 'Marola: open roadmap'),
    about = L('What is already in the game, and what may come next.', 'O que já está no jogo e o que pode vir por aí.');

  const dayWords = new Intl.DateTimeFormat(L('en-US', 'pt-BR'), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  // 27 de dez. de 2026 is too long for its column
  const dayOf = day => (day ? `<time datetime="${day}">${dayWords.format(new Date(day)).replaceAll(' de ', ' ').replace('.', '')}</time>` : `<span aria-label="${L('no date yet', 'ainda sem data')}">–</span>`);
  const featureRow = ({ name, words, day, status }) => `<tr><th scope="row">${L(...name)}<small>${L(...words)}</small></th><td>${dayOf(day)}</td><td><span class="feature-status ${status}">${L(...STATUS_WORDS[status])}</span></td></tr>`;
  const featureTable = (labelledBy, groups) => `<table class="frame feature-table" aria-labelledby="${labelledBy}">
    <thead><tr><th scope="col">${L('Feature', 'Feature')}</th><th scope="col">${L('Expected or done', 'Previsão ou conclusão')}</th><th scope="col">Status</th></tr></thead>
    ${groups}
  </table>`;

  return `${head({ title, about, firstPicture: 'title/roadmap-surfer.webp', styles: ['page-style.css', 'roadmap-style.css'] })}<body data-page="roadmap">
${mobileNotice}
<header class="cover roadmap-cover">
  <div class="roadmap-surfer"><img src="${asset('title/roadmap-surfer.webp')}" alt=""></div>
  <a class="roadmap-logo" href="../"><img src="${asset('brand/marola.svg')}" alt="${L('Marola, back to the page of the game', 'Marola, voltar para a página do jogo')}"></a>
  <div class="roadmap-title">
    <h1>Open roadmap</h1>
    <p>${about}</p>
    ${play(L('Play', 'Jogar'), 'large')}
  </div>
${corner()}</header>

<main>
<section class="roadmap-part" id="releases">
  <h2 id="releases-title">Releases</h2>
  ${featureTable('releases-title', RELEASES.map(({ version, title, features }) => `<tbody><tr class="release-name"><th colspan="3" scope="rowgroup"><span class="strip">${version}<small>${L(...title)}</small></span></th></tr>${features.map(featureRow).join('')}</tbody>`).join('\n    '))}
</section>

<section class="roadmap-part" id="proposals">
  <h2 id="proposals-title">${L('Proposals', 'Propostas')}</h2>
  ${featureTable('proposals-title', `<tbody>${PROPOSALS.map(featureRow).join('') || `<tr class="no-feature"><td colspan="3">${L('Nothing here yet.', 'Nada por aqui ainda.')}</td></tr>`}</tbody>`)}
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
