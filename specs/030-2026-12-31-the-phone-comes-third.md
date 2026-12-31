# Specification: The Phone Comes Third

- **Specification ID**: 030
- **Date**: 2026-12-31
- **Slug**: the-phone-comes-third
- **Status**: Implemented
- **Related Specification**: [014 — The Way In on a Phone](014-2026-12-27-way-in-on-a-phone.md) and [020 — Mobile Is Being Optimized](020-2026-12-28-mobile-is-being-optimized.md), whose notice and field this one takes away.
- **Art Direction**: [The phone comes third](../docs/ART_DIRECTION.md#the-phone-comes-third)

---

## Context & Background

The game is ready on a phone. The page still calls it a beta: in the line at the very top, in a field on the cover on a phone, and in a frame with a field in *In your pocket*.

---

## Problem Statement

### 1. The page doubts what it sells

Who comes with a phone in the hand reads first that the game is not finished there.

### 2. The phone comes late, and explains

It is the fifth part, and half of it is about the controls. Many leave before it.

---

## Solution

1. The word *Beta*, the line at the top and both fields about the phone leave the page.
2. The part of the phone becomes the third one and only sells.
3. The controls go to *Learn to surf*.

---

## Practical Gains

1. **The first thing one reads**:
   - *Before*: "Beta".
   - *Now*: the name of the game and *Play*.
2. **The phone**:
   - *Before*: the fifth part, with a field and a manual.
   - *Now*: the third part, with an announcement, pictures and *Play now*.

---

## User Stories

- [x] 1. As a visitor with a phone, I want to see early that the game runs on it, so that I play right away.
- [x] 2. As a visitor who wants to know how it is played, I want the controls beside the lessons.

---

## Implementation Decisions

1. **(user)** The beta leaves all three places, with "I'll tell you when it's at 100% on phones."
2. **(user)** The part of the phone stands right after Nazaré. *Challenge a friend* becomes the fourth part and *There is no trick button* the fifth.
3. **(user)** Its title is "Surf on the bus." / "Surfa até no ônibus." It keeps the pictures, the sentence under the title and *Play now*.
4. **(user)** The left thumb, the big button, the hand and the line for left-handed players go to *Learn to surf*.
5. **(user)** The fields for the next waves and for the next beach stay.
6. **(user)** In the menu of the cover *On your phone* stands before *Challenge*.
7. **(small choice)** On a phone the menu of the cover begins below *Play*. It lay over the field before.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence, in both languages, on a wide window and on simulated phones. What the fields send is caught in the test browser, so that nothing false reaches the form.

---

## Acceptance Criteria

- [x] 1. The page and the surf report say *Beta* nowhere and promise no e-mail about the phone.
- [x] 2. The part of the phone is the third one, with the announcement, the pictures and *Play now*, and explains no control.
- [x] 3. The controls and the line for left-handed players stand in *Learn to surf*, and nowhere else.
- [x] 4. The fields for the next waves and for the next beach are there and send.
- [x] 5. The menu of the cover follows the order of the page and does not lie over *Play* on a phone.
- [x] 6. No error in the console, and `node build-page.mjs` passes.

---

## Out of Scope

- The question about the shops, which the game asks.
- New pictures of the phones.

---

## Further Notes

Decided by the author together with the same change in the game.
