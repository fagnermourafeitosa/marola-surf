// page-behaviour.js — the little that moves: films, the list of the moves, the hours, the boards, the address he leaves, the sign of the level, sharing, the cover under the pointer.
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

// ---- the hours and the boards: one is picked, and its picture takes the place of the other as soon as it is there
for (const choice of ['sky', 'board']) {
  const buttons = [...document.querySelectorAll(`[data-pick-${choice}]`)],
    pictures = [...document.querySelectorAll(`[data-${choice}]`)],
    picked = () => buttons.find(button => button.getAttribute('aria-pressed') === 'true').getAttribute(`data-pick-${choice}`),
    pictureOf = name => pictures.find(picture => picture.getAttribute(`data-${choice}`) === name);
  for (const button of buttons)
    button.addEventListener('click', async () => {
      for (const other of buttons) other.setAttribute('aria-pressed', other === button);
      const wanted = pictureOf(picked());
      wanted.loading = 'eager';
      await wanted.decode().catch(() => {});
      // he may have picked another one meanwhile
      for (const picture of pictures) picture.hidden = picture !== pictureOf(picked());
    });
}

// ---- who wants to hear of the next beach or the next waves leaves his address: it goes to the form at Google that the markup names. Until it has left it stays in the field, and the words under it say why
for (const form of document.querySelectorAll('.ask-address')) {
  const address = form.querySelector('[type=email]'),
    promise = form.querySelector('.address-promise'),
    answer = form.querySelector('.address-answer');
  let sending = false;
  const answerAddress = (words, wrong = false) => {
    answer.textContent = words;
    form.classList.toggle('wrong', wrong);
    if (promise) promise.hidden = !!words;
  };
  address.addEventListener('input', () => {
    if (sending) return;
    address.setAttribute('aria-invalid', false);
    answerAddress('');
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    address.value = address.value.trim();
    const looksRight = address.checkValidity();
    address.setAttribute('aria-invalid', !looksRight);
    if (!looksRight) {
      answerAddress(form.dataset.wrong, true);
      address.focus();
      return;
    }
    sending = true;
    answerAddress(form.dataset.sending);
    let left = false;
    try {
      // Google lets no other page read its answer: this only tells whether the address has left
      await fetch(form.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)), signal: AbortSignal.timeout(20000) });
      left = true;
    } catch {} // no network
    sending = false;
    if (!left) return answerAddress(form.dataset.failed, true);
    answerAddress(form.dataset.worked);
    form.classList.add('worked');
    // page-visits.js counts it
    form.dispatchEvent(new Event('address-left', { bubbles: true }));
    form.querySelector('.address-field').hidden = true;
    // the button he pressed is gone: whoever uses the keyboard goes on from the answer
    answer.tabIndex = -1;
    answer.focus();
  });
}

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

// ---- the sign of the level: three good waves come in, water splashes and the number goes up, until he stands on the last one. Then it begins again
const levelSign = document.querySelector('.level-sign');
if (!calm) {
  const wave = levelSign.querySelector('.level-wave'),
    rest = levelSign.querySelector('.level-rest'),
    number = levelSign.querySelector('.level-number');
  // where the front of the wave stands with 0, 1, 2 and 3 good waves; the ball begins at 214
  const FRONTS = [-34, 78, 146, 262],
    LAST_LEVEL = 3,
    WAVE_EVERY = 1.1, // s from one good wave to the next
    STAYS_ON_LAST = 5; // s
  let level, waves, front, speed, waits, before;
  const write = () => {
    number.textContent = level;
    levelSign.classList.toggle('last', level === LAST_LEVEL);
  };
  const begin = () => {
    level = 1;
    waves = speed = 0;
    front = FRONTS[0];
    waits = WAVE_EVERY;
    write();
  };
  const reachesLevel = () => {
    level++;
    waves = level === LAST_LEVEL ? 3 : 0;
    waits = level === LAST_LEVEL ? STAYS_ON_LAST : WAVE_EVERY * 1.6;
    write();
    levelSign.classList.remove('splash');
    void levelSign.getBoundingClientRect(); // so that it begins anew
    levelSign.classList.add('splash');
  };
  let running = 0;
  const frame = now => {
    const seconds = Math.min((now - (before ?? now)) / 1000, 0.05);
    before = now;
    waits -= seconds;
    if (waits <= 0) {
      if (level === LAST_LEVEL) begin();
      else if (waves < 3) waves++;
      waits += WAVE_EVERY;
    }
    // the wave runs as in the game: drawn to its place, and a little beyond it
    for (let left = seconds; left > 0; left -= 1 / 120) {
      const step = Math.min(left, 1 / 120);
      speed += (26 * (FRONTS[waves] - front) - 8.5 * speed) * step;
      front = Math.max(FRONTS[0], Math.min(FRONTS[3], front + speed * step));
    }
    if (waves === 3 && level < LAST_LEVEL && front > 214) reachesLevel();
    wave.setAttribute('transform', `translate(${front.toFixed(1)} 0)`);
    const rises = Math.max(0, Math.min(1, (front - 214) / 48));
    rest.setAttribute('y', rises ? 33 - 25 * rises : 70);
    running = requestAnimationFrame(frame);
  };
  begin();
  new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(running);
    before = undefined;
    if (isIntersecting) running = requestAnimationFrame(frame);
  }).observe(levelSign);
}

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
