# Specification: A Mark That Is Earned

- **Specification ID**: 031
- **Date**: 2026-12-31
- **Slug**: a-mark-that-is-earned
- **Status**: Implemented
- **Related Specification**: [028 — Pipeline Looks Out to Sea](028-2026-12-30-pipeline-looks-out-to-sea.md), whose film of the mark this one takes away.
- **Art Direction**: [A mark that is earned](../docs/ART_DIRECTION.md#a-mark-that-is-earned)

---

## Context & Background

Since version 4.6.0 the game calculates the mark of a wave in a new way. *Then the mark falls* showed a table with the value of each move and a film with a 9.5 of the old calculation.

---

## Problem Statement

### 1. The part reads like a price list

"Floater 2.0" makes nobody want to play, and the table gives away how the mark is made. What only Marola has, an algorithm of its own, is not named.

---

## Solution

1. The table and the film leave.
2. A large photo, a short text that sells the algorithm, and a button take their place.

---

## Practical Gains

1. **What the part says**:
   - *Before*: what each move is worth.
   - *Now*: somebody who knows surfing looks at your wave.

---

## User Stories

- [x] 1. As a visitor, I want to feel that a high mark is earned, so that I go and get mine.

---

## Implementation Decisions

1. **(user)** The table leaves, and the part sells the algorithm. The title stays.
2. **(user)** The photo: sunset at the Arpoador, somebody seen from behind in a cabin on the beach, a surfer on a green wave, a laptop with the mark. It was made for this part and does not come from the game. It is an exception to the rule that everything comes from the running game, and only for this picture.
3. **(user)** The screen of the laptop shows the wave of the game at the Arpoador and a large 8.5, in Portuguese 8,5.
4. **(user)** The button is the one of the launch of 4.6.0: "Get my score" / "Buscar minha nota".
5. **(small choice)** Photo and words stand side by side and fit on one screen. On a phone the photo is cut at its sides.
6. The film `mark` leaves the repository: nothing else uses it.

---

## Testing Decisions

In the browser, at widths of 390, 800, 1440 and 3440, in Portuguese, and at 1440 in English, with pictures as evidence.

---

## Acceptance Criteria

- [x] 1. The part has no table and no film, but the photo, the text and the button, in both languages.
- [x] 2. The surfer, the laptop with its mark and the one who looks are whole, wide and on a phone.
- [x] 3. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.
- [x] 4. No error in the console, and nothing reaches beyond the width of the screen.

---

## Out of Scope

- The part of the three levels.
