# Specification: Tell Me the Next Beach

- **Specification ID**: 019
- **Date**: 2026-12-28
- **Slug**: tell-me-the-next-beach
- **Status**: Implemented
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
3. The address goes from the browser straight into a form of the author at Google Forms. There is no server of our own.
4. The answer comes in the same place, without leaving the page.

---

## Practical Gains

1. **News of the next beach**:
   - *Before*: the visitor has to come back by himself and look.
   - *Now*: he hears of it on the day it opens.
2. **A list of who is interested**:
   - *Before*: none.
   - *Now*: the author sees every address among the answers of the form.

---

## User Stories

- [x] 1. As a visitor, I want to leave my e-mail address in a few seconds, so that I hear of the next beach.
- [x] 2. As a visitor, I want to know what I will get, so that I am not afraid of leaving my address.
- [x] 3. As a visitor, I want to see that it worked, so that I do not send it twice.
- [x] 4. As a visitor whose address did not go through, I want to be told and to find it still in the field, so that I can try again.
- [x] 5. As a visitor with the keyboard alone or a screen reader, I want to fill in the field and hear the answer.
- [x] 6. As the author, I want the addresses in one list, so that I can write to them.

---

## Implementation Decisions

1. **(user)** The promise is the next beach, and nothing else.
2. **(user)** The addresses are kept by Google Forms. It was Brevo first: the address arrived there, but the link of the confirmation failed on its side and nobody came into the list, so the user changed it on 2026-12-28.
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

   There is no confirmation by e-mail: Google Forms has none.
9. **(proposal)** The page has its own field, in the look of the page, and sends it to the address of the form. No script and no style of Google is loaded.
10. The form is sent to `formResponse` with one field, the question *Email*, by its name `entry.…`. Google does not let another page read its answer. So the page says "It worked" when the address has left, and "It failed" when there is no network. When Google itself refuses, the page cannot know it: after every change of the form somebody has to send an address and look for it among the answers.
11. The form asks for no Google account, does not limit the answers and has no rule for the field: a refusal would not be seen. The page itself checks the address.
12. The address of the form is public and stands in the page. The link to edit the form never enters the repository.
13. The page keeps no address: not in the browser, not in the address bar, not in the console.
14. **(user)** The second field, under *Desce essa*, is the same one with another label: "Quero saber mais das próximas ondas". In English: "I want to know more about the next waves".
15. **(proposal)** The second one has only its label, the field and the button. The sentence about one email per beach stays with the first one.
16. **(proposal)** Both fields send to the same form.

---

## Needed from the Author

- [x] A form at Google Forms with only the question *Email*, open to everybody with the link: "Marola landing - próxima praia".

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence.

- First of all: one address of the author goes from the page to the real form, and the author sees it among the answers.
- The failure is seen with the network switched off.
- Everything else is checked without sending anything to Google.

---

## Acceptance Criteria

- [x] 1. An address sent from the published page is among the answers of the form, from the English and from the Portuguese page.
- [x] 2. A wrong address is not sent, and the page says why.
- [x] 3. Without a network the page says that it failed, and the address is still in the field.
- [x] 4. Two quick presses send it once.
- [x] 5. The field works with the keyboard alone, has a label, and a screen reader hears the answer. Checked in the code: the answer is a `status`. Not heard with a real screen reader.
- [x] 6. On a phone the keyboard for e-mail addresses opens, and the page does not zoom in on the field.
- [x] 7. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after, and in The Story.
- [x] 8. The page works in both languages, on a wide window and on a simulated phone, without an error in the console and without a sideways scroll.

---

## Out of Scope

- The e-mails: their words, their look and when they are sent.
- A field for the e-mail address inside the game.
