# Specification: How Far They Go

- **Specification ID**: 021
- **Date**: 2026-12-28
- **Slug**: how-far-they-go
- **Status**: Implemented
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md), which left the counting of visits out, [019 — Tell Me the Next Beach](019-2026-12-28-tell-me-the-next-beach.md) and [020 — Mobile Is Being Optimized](020-2026-12-28-mobile-is-being-optimized.md), which have the fields for the e-mail address.
- **Art Direction**: none. Nothing that one sees changes.

---

## Context & Background

The page counts nothing: no visit, no scroll, no press. The game has a property of its own at Google Analytics. There the page is seen only as the place some players came from.

Checked on 2026-12-28 in the code, on the published page and in Analytics.

---

## Problem Statement

### 1. The author does not know how far down people go

The page has fifteen parts between the cover and the end. He cannot see where they stop, so he cannot tell which part holds them and which one sends them away.

### 2. The author does not know which button makes them play

Five places lead to the game. From the outside they are all the same.

### 3. The author does not know which field brings the addresses

The form at Google has only the address. It does not tell which field it came from, nor how many people saw the field and left it empty.

---

## Solution

1. The page counts its visits with Google Analytics.
2. It tells which parts of the page a visitor has seen.
3. It tells that he pressed a button to play, and where it stands.
4. It tells that he left his address, and in which field. The address itself never goes to Analytics.
5. One report in Analytics shows the three, part by part.

---

## Practical Gains

1. **The scroll**:
   - *Before*: nobody knows whether anyone gets to the beaches.
   - *Now*: "of 100 who came, 60 saw the beaches and 20 saw the end".
2. **The button to play**:
   - *Before*: the game sees that somebody came from the page.
   - *Now*: one sees which of the buttons he pressed, and how many never pressed one.
3. **The address**:
   - *Before*: a list of addresses.
   - *Now*: also how many left it for the next waves and how many for the next beach, against how many people saw the field.

---

## User Stories

- [x] 1. As the author, I want to see how many people reach each part of the page, so that I know where they stop.
- [x] 2. As the author, I want to see which button to play is pressed, so that I know what makes them play.
- [x] 3. As the author, I want to see which field the addresses come from, so that I know which one is worth its place.
- [x] 4. As the author, I want to compare a phone with a desktop and English with Portuguese.
- [x] 5. As the author, I want my own work on the page on my computer not to be counted.
- [x] 6. As a visitor, I want the page to be as fast as before, and to work the same when my browser blocks Analytics.
- [x] 7. As a visitor who leaves an address, I want it to go only to the author.

---

## Implementation Decisions

1. **(user)** The page tells three things: the scroll, the press on a button to play, and the address left, in every field.
2. **(proposal)** **The page gets a property of its own at Analytics, "Marola landing",** in the account that has the game. The numbers of the game stay only players. In one property with the game, each person who opens the page would count as a user of the game, and what has been mixed cannot be taken apart again.
   - *The price*: one person is not followed from the page into the game. The page knows that he pressed, and the game goes on seeing that visitors came from the page.
3. **(proposal)** **The scroll is told by parts of the page, not by percent.** Google's own measure tells only [one point, 90% of the page](https://support.google.com/analytics/answer/9216061). And half of the page is another part on a phone than on a wide window. "He saw the beaches" is the same on both.
4. **(proposal)** A part counts as seen when it has been in the middle of the screen for one second. Who jumps over it with a link, or flies past, has not seen it. Each part counts once for each load of the page.
5. **(proposal)** Three events. The first two say the place on the page. **(user)** Each field for the e-mail address is another wish, so the third says what he left it for, in a field of its own:

   | Event | When | What it says |
   |---|---|---|
   | `part_seen` | a part has been in the middle of the screen for one second | `page_place`: the part |
   | `play_press` | he presses a button that leads to the game | `page_place`: the part in which the button stands, or `cover` |
   | `address_left` | the address has left for the form at Google | `email_intent`: `next-waves`, `next-beach`, and those of specification 020 |

   The parts, from top to bottom: `wave`, `why`, `phone`, `beaches`, `sky`, `surfer`, `boards`, `giant`, `moves`, `mark`, `levels`, `replay`, `glitches`, `last-call`, `footer`. `phone` holds the keys too. The cover is the visit itself.
6. **(proposal)** The place is read from the page. A new part, button or field counts without a change in the counting, as long as it has a name.
7. **(proposal)** `address_left` is sent only when the address has left the page, not at the press. A wrong address and a failure without a network do not count. As in 019, the page cannot read Google's answer.
8. **(proposal)** **The address never goes to Analytics,** nor any part of it. Google's own measure of forms stays off.
9. **(proposal)** The tag has the settings of the one in the game: no advertising, no signals of Google, nothing personalised, and no notice on the page. The cookie holds only for the host of the page.
10. **(proposal)** Only the published page counts. On the author's computer the tag is not even loaded.
11. **(proposal)** The tag loads beside the page and never holds it up. When it is blocked, or does not come, everything on the page works the same, without an error in the console.
12. **(small choice)** The counting has a file of its own beside the other behaviour of the page.

### In Analytics

13. **(user)** It is configured in the browser of the author, in the tab he has open.
14. **(proposal)** What is made there, and only after this specification is approved:
    - the property "Marola landing", with the time zone of São Paulo and the Brazilian real, and one web stream with the address of the page;
    - of Google's automatic measures only page views and scrolls;
    - `page_place` and `email_intent` as custom dimensions, with the names "Place on the page" and "What the email is for". Without them the reports do not show the two fields;
    - `address_left` as a key event, so that it stands out in the reports. **(user)** `play_press` is not one: Google sends a key event at once, the page closes as the game opens, and the tag took the cut for a failure and told the press twice;
    - the time that data is kept: [14 months instead of 2](https://support.google.com/analytics/answer/7667196), so that one season can be compared with another;
    - one exploration, "How far they go", with a sheet for each question: *Scroll*, *Jogar* and *Email*. The places, or what the address is for, stand down the side, phone and desktop across, and each cell counts people.
15. **(proposal)** The property of the game is not touched.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser.

- Before it is published: the built page is served under its published address inside the test browser, and what it sends to Analytics is caught and read there. Nothing reaches the real numbers.
- With the tag blocked: *Play*, the fields, the films and the moves work.
- After it is published: one visit in each language, seen in the realtime report. The numbers in the exploration come later: a new custom dimension takes [24 to 48 hours](https://support.google.com/analytics/answer/14240153).

---

## Acceptance Criteria

- [x] 1. A slow scroll from the top to the bottom tells each part once and in order, on a wide window and on a simulated phone, in both languages.
- [x] 2. A part that he jumps over is not told.
- [x] 3. Each button to play is told with its place, and the game opens as before.
- [x] 4. Each field tells one `address_left` with its own `email_intent` when the address has left, and none for a wrong address or without a network.
- [x] 5. No address, and no part of one, is in anything sent to Analytics.
- [x] 6. Nothing is sent from a page on the author's computer.
- [x] 7. With Analytics blocked the page works the same, without an error in the console.
- [x] 8. The visit, a part seen, a press on *Play* and an address left are seen in the realtime report of "Marola landing". Seen on 2026-12-28, with one visit in each language: 2 visits, 6 parts, 2 addresses, and 3 presses for the 2 that were made. The third was the press told twice. Without the key event, 32 presses of 32 were told once.
- [ ] 9. The exploration "How far they go" shows the places, one or two days after the page is published. *Missing: published on 2026-12-28, and Google needs these days to fill it.*
- [x] 10. The page looks as before. Checked in the code: no style and no words changed.

---

## Out of Scope

- Following one person from the page into the game.
- Counting anything new inside the game.
- Other presses: sharing, the coffee, the moves, the hours, the boards.
- Films watched.
- Advertising, and lists of people to reach again.
- A notice about cookies.
- The form at Google: it stays with its one question, and its list still does not tell what each address was left for.

---

## Further Notes

Specification 020 is being made at the same time, and brings two more fields. They use the same component as those of 019, so they are counted without a change here, whichever of the two is published first.
