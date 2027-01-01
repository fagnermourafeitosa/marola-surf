# Specification: Play With Your Thumbs

- **Specification ID**: 033
- **Date**: 2027-01-01
- **Slug**: play-with-your-thumbs
- **Status**: Implemented
- **Related Specification**: [030 — The Phone Comes Third](030-2026-12-31-the-phone-comes-third.md), whose decision 4 this one replaces.
- **Art Direction**: [Play with your thumbs](../docs/ART_DIRECTION.md#play-with-your-thumbs)

---

## Context & Background

Since version 4.9.0 the game opens in the browser of an iPhone, and its screen on a phone shows less. The page still shows the old screen and says that an iPhone needs the icon.

---

## Problem Statement

1. The pictures and the sentence of *Surf on the bus* are no longer true.
2. Three still pictures do not show that the controls answer, and one of them is mostly a window with a question.
3. What the thumbs do stands in *Learn to surf*, far from the phones and loose on a computer.

---

## Implementation Decisions

1. **(user)** The large phone shows a film of the game on a phone. Every touch is seen on the controls.
2. **(user)** The picture with the window *Want to try?* goes. In its place stands another beach, Pipeline, with the yellow button pressed and the directions pulled.
3. **(user)** The left thumb, the big button, the hand and the line for left-handed players move from *Learn to surf* to *Surf on the bus*.
4. **(user)** The heights are fitted, so that all of the part is seen at once.
5. **(small choice)** The sentence says: open it and play, on an iPhone or an Android.
6. **(user)** Version 4.9.0 is a card of the surf report, in the second place. The one of 4.6.0 keeps the top and the cover.

---

## Testing Decisions

Every check is made in the browser, in both languages, on wide, low and very wide windows and on a simulated phone.

---

## Acceptance Criteria

- [x] 1. The large phone plays a film, in the language of the page, and the directions and the yellow button answer in it.
- [x] 2. No picture of the part shows a window with a question.
- [x] 3. What the thumbs do stands in *Surf on the bus*, and nowhere else.
- [x] 4. On a computer, at 1440 × 900, 1366 × 680 and 3440 × 1290, the whole part is seen without scrolling.
- [x] 5. The page says nowhere that an iPhone needs the icon to play.
- [x] 6. The surf report has 10 cards, with 4.9.0 in the second place, and the cover says version 4.9.
- [x] 7. No error in the console, and `node build-page.mjs` passes.

---

## Out of Scope

- The part *Learn to surf*, other than what leaves it.
