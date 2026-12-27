# Specification: The Maker Speaks for Itself

- **Specification ID**: 011
- **Date**: 2026-12-27
- **Slug**: the-maker-speaks
- **Status**: Implemented
- **Related Specification**: [010 — He Has a Temper of His Own](010-2026-12-27-he-has-a-temper-of-his-own.md), whose words go. [003 — Nazaré Opens the Page](003-2026-12-27-nazare-opens-the-page.md), whose two stances go.
- **Art Direction**: [The maker speaks for itself](../docs/ART_DIRECTION.md#the-maker-speaks-for-itself).

---

## Problem Statement

"Make him yours" explained in words what the surfer looks like, how his body rides, which foot stands in front and how he takes a fall. The screen of the game where one makes him was nowhere on the page.

---

## Solution

The screen where one makes the surfer takes the place of the words. Below it stand the three tempers, each a picture and a name.

---

## Implementation Decisions

1. **(user)** The page shows the screen where one makes the surfer.
2. **(user)** No explanations. The part has its title, the screen and the names of the three tempers.
3. **(user)** Regular and Goofy go.
4. **(small choice)** The screen is that of the published game, in the language of the page, with one surfer already made. On an upright phone it is the upright one of the game.

---

## Acceptance Criteria

- [x] 1. The part holds only its title, the screen and the three tempers with their names.
- [x] 2. The screen comes from the published game, in both languages, wide and upright.
- [x] 3. Each picture has a text that says what is in it.
- [x] 4. The page works in both languages, at 1440, 1024 and 390 wide, without an error in the console.
- [x] 5. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after.

---

## Out of Scope

- The other parts of the page.
- Any change of the game.
