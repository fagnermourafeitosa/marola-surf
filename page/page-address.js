// page-address.js — sends what a visitor leaves: his address, and on the roadmap an idea with it.
//
// Does:      sends each form to the one at Google that the markup names, and answers him. Until it has left, what he wrote stays in the fields, and the words under them say why.
//            Tells the page with 'address-left' that it has left: page-visits.js counts it.
// Does not:  keep or show anything of it.
// Used by:   shared-parts.mjs, which makes these forms.
for (const form of document.querySelectorAll('.ask-address')) {
  const fields = [...form.querySelectorAll('input, textarea')],
    promise = form.querySelector('.address-promise'),
    answer = form.querySelector('.address-answer');
  let sending = false;
  const answerAddress = (words, wrong = false) => {
    answer.textContent = words;
    form.classList.toggle('wrong', wrong);
    if (promise) promise.hidden = !!words;
  };
  for (const field of fields)
    field.addEventListener('input', () => {
      if (sending) return;
      field.setAttribute('aria-invalid', false);
      answerAddress('');
    });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    for (const field of fields) {
      field.value = field.value.trim();
      field.setAttribute('aria-invalid', !field.checkValidity());
    }
    const wrongField = fields.find(field => !field.checkValidity());
    if (wrongField) {
      // the words of the form are those for a wrong address
      answerAddress(wrongField.dataset.wrong ?? form.dataset.wrong, true);
      wrongField.focus();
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
    form.dispatchEvent(new Event('address-left', { bubbles: true }));
    for (const asked of form.querySelectorAll('.address-field, .idea-field')) asked.hidden = true;
    // the button he pressed is gone: whoever uses the keyboard goes on from the answer
    answer.tabIndex = -1;
    answer.focus();
  });
}
