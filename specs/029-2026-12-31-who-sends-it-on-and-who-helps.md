# Specification: Who Sends It On, and Who Helps

- **Specification ID**: 029
- **Date**: 2026-12-31
- **Slug**: who-sends-it-on-and-who-helps
- **Status**: Implemented
- **Related Specification**: [021 — How Far They Go](021-2026-12-28-how-far-they-go.md), which counts the page and left sharing and the coffee out, [004 — Buy Me a Coffee](004-2026-12-27-buy-me-a-coffee.md) and [009 — One Wording for WhatsApp](009-2026-12-27-one-wording-for-whatsapp.md), which made the buttons.
- **Art Direction**: none. Nothing that one sees on the page changes.

---

## Context & Background

The page has one purpose: whoever opens it wants to play, and to send it to somebody. Since 021 it counts the first half: the visit, the parts seen, the press on *Play* and the address left. Sharing and the coffee are not counted at all.

Checked on 2026-12-31 in the code:

| Button | Where it stands | What it does | Counted |
|---|---|---|---|
| *WhatsApp it* / *Manda no zap* | the cover and the last call, on every page | opens WhatsApp with the words and the link of the page | no |
| *Challenge on WhatsApp* / *Desafie no zap* | the part of the challenge | opens WhatsApp with the words and a link into the game | no |
| *Share the link* / *Compartilhar o link* | the last call, on every page | opens the sharing of the system, or copies the link | no |
| *Buy me a coffee* / *Me paga um café* | the cover and the footer, on every page | opens the panel with the code of Pix | no |
| *Copy the Pix code* / *Copiar código Pix* | in that panel | copies the code | no |

---

## Problem Statement

### 1. The author does not know whether people send the page on

Nobody can say whether *WhatsApp it* is pressed ten times a day or never, nor which of its places works.

### 2. The author does not know whether a shared link brings anybody

WhatsApp often does not tell the page where a visitor comes from. A friend who opens the link falls under "(direct)", together with everybody whose origin is unknown.

### 3. The author does not know whether anybody means to help

A Pix shows up in the bank, but not how many people opened the coffee and went away.

---

## Solution

1. The page tells that he pressed a button of WhatsApp, and where it stands.
2. It tells that he shared or copied the link.
3. A link that leaves by one of these buttons carries a mark, so that whoever comes by it is counted as such.
4. The page tells that he opened the coffee, and that he copied the code of Pix.
5. The report of the page gets a row with the five numbers.

---

## Practical Gains

1. **Sending it on**:
   - *Before*: nothing is known.
   - *Now*: "of 100 who came, 6 pressed WhatsApp, and 4 of them on the cover".
2. **The friend who comes**:
   - *Before*: he is one of many under "(direct)".
   - *Now*: "9 people came by a link that somebody sent them".
3. **The coffee**:
   - *Before*: only the Pix in the bank.
   - *Now*: also how many opened it and how many copied the code.

---

## User Stories

- [ ] 1. As the author, I want to see how many people press WhatsApp, and in which place, so that I know which button is worth its place. *Missing: the numbers come after the publication.*
- [ ] 2. As the author, I want to see how many people share or copy the link. *Missing: the numbers come after the publication.*
- [ ] 3. As the author, I want to see how many people came by a shared link, so that I know whether sharing brings players. *Missing: the numbers come after the publication.*
- [ ] 4. As the author, I want to see how many people opened the coffee and how many copied the code of Pix. *Missing: the numbers come after the publication.*
- [ ] 5. As the author, I want these numbers in the report of the page, beside the others. *Missing: the numbers come after the publication.*
- [x] 6. As a visitor, I want every button to work as before, also when my browser blocks Analytics.

---

## Implementation Decisions

### What the page tells

1. **(user)** The page counts who shared, who came by a shared link, the button of WhatsApp and the coffee.
2. **(proposal)** Three new events, in the property of the page:

   | Event | When | What it says |
   |---|---|---|
   | `page_shared` | he presses a button of WhatsApp, or the link has been shared or copied | `share_way`: `whatsapp`, `whatsapp-challenge`, `share-sheet` or `link-copied`; `page_place`: the part in which the button stands |
   | `coffee_opened` | the panel of the coffee opens | `page_place`: `cover` or `footer`, with the name of the page before it, as in 021 |
   | `pix_copied` | the code of Pix has been copied | nothing more |

3. **(proposal)** **What is counted is what the page can know.**
   - *WhatsApp*: the press. Whether he then picked a friend and sent it, the page never learns.
   - *The sharing of the system*: only when it went through. [Who closes it again](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share) is not counted.
   - *The coffee*: that it was opened and that the code was copied. Whether a Pix was made is seen only in the bank. Who reads the drawn code with his phone counts only as one who opened the coffee.
4. **(proposal)** None of the three is a key event. The reason is in 021: a key event was told twice when the page closed.
5. **(proposal)** Nothing about the code of Pix, the friend or the message goes to Analytics.
6. **(small choice)** The counting stays in `page/page-visits.js`. The buttons say when something was done, as the address already does; they do not know Analytics.

### The mark in the link

7. **(market practice)** The mark is the one that [Google Analytics reads by itself](https://support.google.com/analytics/answer/10917952): `utm_source`, `utm_medium` and `utm_campaign`. The visit then shows up in the reports without a change in the counting.

   | Link | `utm_source` | `utm_medium` | `utm_campaign` |
   |---|---|---|---|
   | *WhatsApp it* | `whatsapp` | `share` | `page` |
   | *Share the link* | `share-button` | `share` | `page` |
   | *Challenge on WhatsApp*, which leads into the game | `whatsapp` | `share` | `challenge` |

   - *The price*: the link in the message is longer than `marola.online`. The picture and the title below it stay the same.
8. **(proposal)** The friend who opens the link of the challenge goes straight into the game, so he is counted in the property of the game, not here. The game needs no change: it reads the parameters it knows and leaves the others alone.
9. **(proposal)** The address of the page itself stays clean: `canonical`, `og:url` and the links between the languages carry no mark.
10. **(proposal)** Who copies the address from the browser by hand is not marked. He stays under "(direct)".

### In Analytics and in the report

11. **(proposal)** `share_way` becomes a custom dimension of the property of the page, with the name "How it was shared". `page_place` is there already.
12. **(user)** The report of the page shows the new numbers. **(proposal)** They stand in one row of five below the first one, in the same look:

    | Card | What it counts |
    |---|---|
    | *Clicou no zap* | people with `page_shared` by `whatsapp` or `whatsapp-challenge` |
    | *Compartilhou o link* | people with `page_shared` by `share-sheet` or `link-copied` |
    | *Veio por link de amigo* | people whose visit has the medium `share` |
    | *Abriu a doação* | people with `coffee_opened` |
    | *Copiou o Pix* | people with `pix_copied` |

    The charts below move down by one row. The filters of language, page, device and period hold for the five.
13. **(proposal)** The row is made after the page is published and the first events have arrived. Until then it would only show empty cards. The numbers begin on that day: nothing before it can be recovered.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser.

- Before it is published: the built page is served under its published address inside the test browser, and what it sends to Analytics is caught and read there. Nothing reaches the real numbers.
- Each button in both languages, on a wide window and on a simulated phone; the sharing of the system once finished and once closed.
- With the tag blocked: WhatsApp, sharing, the coffee and the copy of the code work.
- After it is published: one press of each and one visit by a marked link, seen in the realtime report.

---

## Acceptance Criteria

- [x] 1. Each button of WhatsApp tells one `page_shared` with its `share_way` and its place, and WhatsApp opens with the same words as before.
- [x] 2. The link shared by the system or copied tells one `page_shared`. Closing the sharing of the system tells none.
- [x] 3. Opening the coffee tells one `coffee_opened` with its place, and copying the code tells one `pix_copied`. The code that is copied is the same as before.
- [x] 4. The links that leave by the three buttons carry the marks of decision 7, and the page opens with its picture and its title.
- [x] 5. The marked link of the challenge opens the game with that beach and those points.
- [x] 6. A visit by a marked link is told to Analytics with the medium `share`.
- [x] 7. Neither the code of Pix nor the words of a message are in anything sent to Analytics.
- [x] 8. With Analytics blocked every button works, without an error in the console.
- [x] 9. The page looks as before, in both languages, on a wide window and on a simulated phone.
- [ ] 10. After it is published, the three events and one visit by a marked link are seen in the realtime report. *Missing: it can only be seen after the publication.*
- [ ] 11. The report of the page shows the row of five cards with real numbers, and the filters hold for them. *Missing: it is made after the publication, when the first events have arrived.*

---

## Out of Scope

- Whether the message was sent, and whether a Pix was made.
- The videos shared in the game: the game counts them.
- The other presses: the moves, the hours, the boards, the credits.
- Any change of the buttons, their words or their places.

---

## Further Notes

021 left "sharing" and "the coffee" out of its scope. This specification brings both in. Everything else in 021 holds.
