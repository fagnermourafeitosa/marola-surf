// page-behaviour.js — the little that moves: films, the list of the moves, the hours, sharing, the cover under the pointer.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const upright = matchMedia('(max-width: 700px)').matches; // a phone gets the square films, cut close to the surfer

// ---- films: loaded and started when they come into view. Who asked for less motion starts them himself, and everybody can stop them
const portuguese = document.documentElement.lang.startsWith('pt'),
  STOP_WORDS = portuguese ? ['Parar o filme', 'Rodar o filme'] : ['Stop the film', 'Play the film'];
const filmsInView = new IntersectionObserver(
  entries => {
    for (const { target: film, isIntersecting } of entries) {
      if (isIntersecting && !film.stopped) startFilm(film);
      else film.pause();
    }
  },
  { rootMargin: '80px', threshold: 0.15 },
);
// a film that stands upright by itself has one cut for every screen
const cutOf = film => `${film.dataset.film}${upright && !('oneCut' in film.dataset) ? '-square' : ''}`;
function startFilm(film) {
  if (!film.src) film.src = `${cutOf(film)}.mp4`;
  film.play().catch(() => {}); // a phone that saves its battery says no: the still picture stays
}
// the still picture of a film loads a screen earlier, so that the first screen stays light
const stillsNear = new IntersectionObserver(
  entries => {
    for (const { target: film, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      film.poster = `${cutOf(film)}.webp`;
      stillsNear.unobserve(film);
    }
  },
  { rootMargin: '900px' },
);
for (const film of document.querySelectorAll('video[data-film]')) stillsNear.observe(film);
for (const film of document.querySelectorAll('video[data-film]')) {
  film.stopped = calm;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'film-button';
  const say = () => {
    button.setAttribute('aria-label', STOP_WORDS[film.stopped ? 1 : 0]);
    button.classList.toggle('stopped', film.stopped);
  };
  button.addEventListener('click', () => {
    film.stopped = !film.stopped;
    if (film.stopped) film.pause();
    else startFilm(film);
    say();
  });
  say();
  film.after(button);
  filmsInView.observe(film);
}

// ---- the moves: one sheet at a time, by click or with the arrows
const moveButtons = [...document.querySelectorAll('.move-list [role=tab]')];
function pickMove(button, focus) {
  for (const other of moveButtons) {
    const chosen = other === button;
    other.setAttribute('aria-selected', chosen);
    other.tabIndex = chosen ? 0 : -1;
    document.getElementById(other.getAttribute('aria-controls')).hidden = !chosen;
  }
  if (focus) button.focus();
}
moveButtons.forEach((button, i) => {
  button.addEventListener('click', () => pickMove(button));
  button.addEventListener('keydown', e => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    pickMove(moveButtons[(i + step + moveButtons.length) % moveButtons.length], true);
  });
});

// ---- the hours
for (const button of document.querySelectorAll('[data-pick-sky]'))
  button.addEventListener('click', () => {
    for (const other of document.querySelectorAll('[data-pick-sky]')) other.setAttribute('aria-pressed', other === button);
    for (const sky of document.querySelectorAll('[data-sky]')) sky.hidden = sky.dataset.sky !== button.dataset.pickSky;
  });

// ---- sharing: the way of the system, and where there is none the link is copied
for (const button of document.querySelectorAll('[data-share]'))
  button.addEventListener('click', async () => {
    const url = document.querySelector('link[rel=canonical]').href;
    try {
      if (navigator.share) await navigator.share({ title: button.dataset.title, url });
      else {
        await navigator.clipboard.writeText(url);
        const words = button.textContent;
        button.textContent = button.dataset.copied;
        setTimeout(() => (button.textContent = words), 1800);
      }
    } catch {} // he closed it again
  });

// ---- the first glitch is the title itself: who presses it has found one
const glitch = document.querySelector('[data-glitch]');
glitch.addEventListener('click', () => {
  glitch.closest('section').querySelector('p').textContent = glitch.dataset.found;
  // taken off and put on again, so that it breaks at every press
  glitch.classList.remove('found');
  void glitch.offsetWidth;
  glitch.classList.add('found');
});

// ---- the credits: a small page that opens from the footer
const credits = document.querySelector('.credits');
document.querySelector('[data-credits]').addEventListener('click', () => credits.showModal());
credits.addEventListener('click', e => e.target === credits && credits.close()); // a click beside it

// ---- a coffee for the author: a small page with the code of Pix
const coffee = document.querySelector('.coffee');
for (const button of document.querySelectorAll('[data-coffee]')) button.addEventListener('click', () => coffee.showModal());
coffee.addEventListener('click', e => e.target === coffee && coffee.close()); // a click beside it
const copy = coffee.querySelector('[data-copy-pix]');
copy.addEventListener('click', async () => {
  const words = copy.textContent;
  await navigator.clipboard.writeText(copy.dataset.copyPix);
  copy.textContent = copy.dataset.copied;
  setTimeout(() => (copy.textContent = words), 1800);
});

// ---- the cover gives way a little under the pointer, as in the game
const cover = document.querySelector('.cover');
if (!calm && matchMedia('(pointer: fine)').matches)
  cover.addEventListener('pointermove', e => {
    cover.style.setProperty('--pointer-x', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    cover.style.setProperty('--pointer-y', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  });
