# Specification: Tell Me the Next Beach

- **Specification ID**: 019
- **Date**: 2026-12-28
- **Slug**: tell-me-the-next-beach
- **Status**: In Progress
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md), which has the part of the beaches.
- **Art Direction**: [A field for the next beach](../docs/ART_DIRECTION.md#a-field-for-the-next-beach), [A field under the film of Nazaré](../docs/ART_DIRECTION.md#a-field-under-the-film-of-nazaré).

---

## Context & Background

The page wants one to play and to send it on. Who has done both goes away, and the author has no way to reach him again. The page is static, on GitHub Pages, and cannot keep an e-mail address by itself.

---

## Problem Statement

### 1. Who wants more beaches cannot say so

He sees the beaches there are, and nothing tells him that another one is coming, or lets him ask to be told.

### 2. The author does not know who is interested

---

## Solution

1. Under the cards of the beaches stands a promise, a field for the e-mail address and a button.
2. The same field stands a second time under *Drop in* / *Desce essa*, the button of the film of Nazaré, with other words.
3. The address goes from the browser straight into a list of the author at Brevo. There is no server of our own.
4. The answer comes in the same place, without leaving the page.

---

## Practical Gains

1. **News of the next beach**:
   - *Before*: the visitor has to come back by himself and look.
   - *Now*: he hears of it on the day it opens.
2. **A list of who is interested**:
   - *Before*: none.
   - *Now*: the author sees every address in Brevo.

---

## User Stories

- [ ] 1. As a visitor, I want to leave my e-mail address in a few seconds, so that I hear of the next beach.
- [ ] 2. As a visitor, I want to know what I will get, so that I am not afraid of leaving my address.
- [ ] 3. As a visitor, I want to see that it worked, so that I do not send it twice.
- [ ] 4. As a visitor whose address did not go through, I want to be told and to find it still in the field, so that I can try again.
- [ ] 5. As a visitor with the keyboard alone or a screen reader, I want to fill in the field and hear the answer.
- [ ] 6. As the author, I want the addresses in one list, so that I can write to them.

---

## Implementation Decisions

1. **(user)** The promise is the next beach, and nothing else.
2. **(user)** The addresses are kept by Brevo.
3. **(user)** The author writes and sends every e-mail. The page and this specification have no part in it.
4. **(proposal)** The place is under the cards of the beaches, in the same part. There one has just seen the beaches and wants another. The end of the page stays with *Play* and the two buttons that send the page on.
5. **(proposal)** The page does not name the next beach: the author has not announced it.
6. **(proposal)** *Play* stays the one main button. The button of the field is a dark one, as *Share the link*, not a yellow plate.
7. **(proposal)** The only thing asked for is the e-mail address.
8. **(small choice)** The words:

   | Where | English | Portuguese |
   |---|---|---|
   | Title | A new beach is coming. | Vem praia nova aí. |
   | Sentence | Leave your email and I'll tell you the day it opens. | Deixe seu email e eu te aviso no dia em que ela abrir. |
   | Field | your email | seu email |
   | Button | Tell me | Me avisa |
   | Under it | One email per beach. Nothing else. | Um email por praia. Mais nada. |
   | While it goes | Sending… | Enviando… |
   | It worked | Got it. I'll tell you. | Anotado. Eu te aviso. |
   | Not an address | That email doesn't look right. | Esse email não parece certo. |
   | It failed | It didn't go through. Try again. | Não foi. Tente de novo. |

   When the form at Brevo asks for a confirmation by e-mail, "It worked" says so instead: "Almost there. Confirm in your email." / "Quase lá. Confirme no seu email."
9. **(proposal)** The page has its own field, in the look of the page, and sends it to the address of the form of Brevo. No script and no style of Brevo is loaded.
10. The form is sent with `isAjax=1` in its address, with the fields `EMAIL`, `email_address_check` (hidden and empty, against robots) and `locale` (`en` or `pt`). It worked only when the answer is JSON with `success: true`. This comes from reports of developers, not from the documentation of Brevo, so it is the first thing to be proved, with the real form.
11. The form at Brevo has no captcha: with one, a field of our own cannot send.
12. The address of the form is public and stands in the page. The API key of Brevo never enters the repository.
13. The page keeps no address: not in the browser, not in the address bar, not in the console.
14. **(user)** The second field, under *Desce essa*, is the same one with another label: "Quero saber mais das próximas ondas". In English: "I want to know more about the next waves".
15. **(proposal)** The second one has only its label, the field and the button. The sentence about one email per beach stays with the first one.
16. **(proposal)** Both fields send to the same list.

---

## Needed from the Author

- [ ] The address of the form at Brevo, the one in `action="..."`, with only the e-mail field and linked to the list.
- [ ] Whether the form asks for a confirmation by e-mail.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence.

- First of all: one address of the author goes from the page to the real form, and the author sees it in the list. When Brevo does not let the page read its answer, stop and ask the user.
- The failure is seen with the network switched off.
- Everything else is checked without sending anything to Brevo.

---

## Acceptance Criteria

- [ ] 1. An address sent from the published page is in the list at Brevo, from the English and from the Portuguese page.
- [ ] 2. A wrong address is not sent, and the page says why.
- [ ] 3. Without a network the page says that it failed, and the address is still in the field.
- [ ] 4. Two quick presses send it once.
- [ ] 5. The field works with the keyboard alone, has a label, and a screen reader hears the answer.
- [ ] 6. On a phone the keyboard for e-mail addresses opens, and the page does not zoom in on the field.
- [ ] 7. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after, and in The Story.
- [ ] 8. The page works in both languages, on a wide window and on a simulated phone, without an error in the console and without a sideways scroll.

---

## Out of Scope

- The e-mails: their words, their look and when they are sent.
- A field for the e-mail address inside the game.
