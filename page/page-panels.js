// page-panels.js — the buttons that every page has: sharing it, the credits, and the coffee with its code of Pix.
//
// Used by:   shared-parts.mjs, which makes these buttons.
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
