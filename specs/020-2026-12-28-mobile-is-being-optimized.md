# Specification: Mobile Is Being Optimized

- **Specification ID**: 020
- **Date**: 2026-12-28
- **Slug**: mobile-is-being-optimized
- **Status**: Implemented
- **Related Specification**: [014 — The Way In on a Phone](014-2026-12-27-way-in-on-a-phone.md), [019 — Tell Me the Next Beach](019-2026-12-28-tell-me-the-next-beach.md), which has the field for the e-mail address.
- **Art Direction**: [Mobile says that it is an alpha](../docs/ART_DIRECTION.md#mobile-says-that-it-is-an-alpha)

---

## Context & Background

The page invites to play on a phone: a large *Play* on the cover and a part of its own, *In your pocket*. The game opens there, but it does not work well yet. On a desktop it does.

Points marked **(user)** were said by the user. Points marked **(proposal)** are choices of this specification, and the approval decides about them.

---

## Problem Statement

### 1. Nobody is told that the mobile mode is not finished

Who plays on a phone today takes what he sees for the finished game, and does not come back.

### 2. Who came by phone cannot be called back

---

## Solution

1. A notice at the very top of the page says that the mobile mode is being optimized.
2. On a phone the same notice says that on a computer the game is already at 100%. The part *In your pocket* says that the game still stutters.
3. In both places one can leave the e-mail address, to be told when the mobile mode is at 100%.

---

## Practical Gains

1. **The right expectation**:
   - *Before*: a bad first go on a phone looks like a bad game.
   - *Now*: he knows that it is an alpha, and where the game is good today.
2. **A way back**:
   - *Before*: he goes away.
   - *Now*: the author can write to him when it is ready.

---

## User Stories

- [x] 1. As a visitor on a phone, I want to know before I press *Play* that the mobile mode is not finished.
- [x] 2. As a visitor on a phone, I want to know that the game works better on a desktop, so that I can play it there.
- [x] 3. As a visitor, I want to leave my e-mail address and be told when mobile is at 100%.
- [x] 4. As a visitor on a desktop, I want to know it without being held up.

---

## Implementation Decisions

1. **(user)** Nothing that the page has for phones today goes away: the *Play* of the cover, the pictures, the thumbs and the way in for Android and iPhone stay.
2. **(user)** The notice stands at the top, on a desktop and on a phone.
3. **(user)** The field is the one of specification 019, and sends to the same form at Google. The form has one question, so its list does not tell who asked for the mobile mode and who asked for a beach.
4. **(proposal)** On a desktop the notice is one quiet line. On a phone the field stands on the cover too, right under *Play*.
5. **(proposal)** *Play* stays the main button, also on a phone. The notice warns, it does not close the door.
6. **(small choice)** The words:

   | Where | English | Portuguese |
   |---|---|---|
   | Mark | Alpha | Alpha |
   | Notice at the top, on a computer | Mobile mode is being optimized. | O modo mobile está sendo otimizado. |
   | Notice at the top, on a phone **(user)** | Still being optimized on phones. On a computer it's already at 100%. | No celular ainda está sendo otimizado. No computador já está 100%. |
   | In your pocket | It still stutters, for real. | Ainda engasga mesmo. |
   | Label of the field | Want to know when it's ready? | Quer saber quando ficar pronto? |
   | It worked | Got it. | Anotado. |
   | Button, and what else it answers | as in 019 | as in 019 |

7. **(user)** Nothing is said twice.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence. Nothing is sent to Google while testing.

---

## Acceptance Criteria

- [x] 1. The notice is seen without scrolling, on a desktop and on a phone, in both languages.
- [x] 2. On a phone *Play* and the field are both seen on the cover, and neither lies over the name or over his face.
- [x] 3. Everything the page had for phones is still there.
- [x] 4. The new fields answer as those of 019: worked, wrong address, no network.
- [x] 5. No error in the console, and no new sideways scroll.
- [x] 6. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after, and in The Story.

---

## Out of Scope

- The notice inside the game: it has a specification of its own there.
- The optimization of the mobile mode.
- The e-mail that is sent when it is ready.
- The films.
