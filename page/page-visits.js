// page-visits.js — counts who comes, how far down he goes, the button that makes him play and what he left his address for: Google Analytics, in the property "Marola landing".
//
// Does:      loads the tag on the published page, and tells three events: part_seen, play_press and address_left.
// Does not:  tell the address, or anything else that he wrote; count on the computer of the author; hold the page up: without the tag it goes on the same.
// Used by:   shared-parts.mjs, as a script of every page. page-address.js says when an address has left.
const MEASUREMENT = 'G-Z7560028MD', // public by nature. The game has a property of its own
  SEEN_AFTER = 1000; // ms in the middle of the screen: who flies past has not seen it

const publishedHost = new URL(document.querySelector('link[rel=canonical]').href).hostname;
if (location.hostname === publishedHost) countVisit();

function countVisit() {
  window.dataLayer = [];
  // Google reads the arguments object itself: an array in its place is ignored
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  // with 'set' and before 'config': as options of 'config' Google leaves them unread
  gtag('set', { cookie_domain: publishedHost, allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('js', new Date());
  gtag('config', MEASUREMENT);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT}`;
  document.head.append(tag);

  countPartsSeen(place => gtag('event', 'part_seen', { page_place: place }));
  countPlayPresses(place => gtag('event', 'play_press', { page_place: place }));
  document.addEventListener('address-left', e => gtag('event', 'address_left', { email_intent: e.target.dataset.emailIntent }));
}

// the name of the part of the page in which something stands: a new part counts by itself
function placeOf(element) {
  const part = element.closest('header, section, footer');
  const place = part ? part.id || part.classList[0] || part.localName : 'page',
    page = document.body.dataset.page;
  // the last call and the footer stand on every page: only the page of the game leaves its name out
  return page ? `${page}-${place}` : place;
}

// each part once for each load of the page
function countPartsSeen(tellPart) {
  const waiting = new Map();
  function watch(entries, watcher) {
    for (const { target: part, isIntersecting } of entries) {
      clearTimeout(waiting.get(part));
      if (!isIntersecting) continue;
      const seen = () => {
        watcher.unobserve(part);
        tellPart(placeOf(part));
      };
      waiting.set(part, setTimeout(seen, SEEN_AFTER));
    }
  }
  // a line across the middle of the screen
  const middle = new IntersectionObserver(watch, { rootMargin: '-50% 0px -50% 0px' });
  for (const part of document.querySelectorAll('main > section')) middle.observe(part);
  // the footer is the end of the page: it never comes up to the middle
  new IntersectionObserver(watch, { threshold: 0.5 }).observe(document.querySelector('body > footer'));
}

function countPlayPresses(tellPlay) {
  const pressed = e => {
    const button = e.target.closest('a[href^="https://marola.xokepoint.com"]');
    if (button) tellPlay(placeOf(button));
  };
  document.addEventListener('click', pressed);
  // the middle button of the mouse opens the game in a new tab
  document.addEventListener('auxclick', e => e.button === 1 && pressed(e));
}
