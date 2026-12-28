# Specification: Pick Your Board

- **Specification ID**: 018
- **Date**: 2026-12-27
- **Slug**: pick-your-board
- **Status**: Implemented
- **Related Specification**: [011 — The Maker Speaks for Itself](011-2026-12-27-the-maker-speaks.md), whose screen of the game is taken again.
- **Art Direction**: [Pick your board](../docs/ART_DIRECTION.md#pick-your-board).

---

## Problem Statement

Since version 2.1.0 a player picks the board of his surfer, and the page does not show it. The screen of the maker on the page is older than that: he stands there without a board.

---

## Solution

A new part after the surfer, with the choice of the game itself: one presses a board, and the surfer holds it. The screen of the maker is taken again.

---

## Implementation Decisions

1. **(user)** The page shows the choice of the boards as the game has it.
2. Title only: "Pick your board" / "A prancha é sua". The page does not say how many boards there are, and not that one rides better than another: only the paint changes.
3. **Act and job:** after the surfer, before the giant. He is mine, and now his board too. What one feels: which one is mine?
4. The board of Brazil is picked at first, as in the film of the giant that follows.
5. A new board of the game is one more line in `BOARDS` and its two pictures.
6. The hours and the boards share one piece of behaviour. The new picture takes the place of the old one only when it has been loaded.

---

## Acceptance Criteria

- [x] 1. Every board can be picked with the mouse, the finger and the keyboard, and the surfer holds the one that is picked.
- [x] 2. Of two presses in a row the last one counts.
- [x] 3. The hours work as before.
- [x] 4. The screen of the maker shows him with his board, in both languages, wide and upright.
- [x] 5. The page works at 1920, 1440, 1024, 820, 701, 390 and 360 wide, without an error in the console and without a sideways scroll.
- [x] 6. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after, and the part has its row in The Story.

---

## Out of Scope

- The films.
