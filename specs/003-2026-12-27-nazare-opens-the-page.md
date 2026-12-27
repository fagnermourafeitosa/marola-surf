# Specification: Nazaré Opens the Page

- **Specification ID**: 003
- **Date**: 2026-12-27
- **Slug**: nazare-opens-the-page
- **Status**: Implemented
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md), [002 — The Wave Is in Charge](002-2026-12-26-the-wave-is-in-charge.md)
- **Art Direction**: [Nazaré opens the page](../docs/ART_DIRECTION.md#nazaré-opens-the-page), [Regular, goofy and the pigdog](../docs/ART_DIRECTION.md#regular-goofy-and-the-pigdog), [Who made it](../docs/ART_DIRECTION.md#who-made-it)

---

## Context & Background

The game has a fourth beach, Nazaré, a choice of the front foot, and an eleventh move, the pigdog. All three are in version 1.2.0. The page showed three beaches and ten moves.

---

## Problem Statement

### 1. What is new in the game was not on the page

Nazaré is the beach that is like no other, and a visitor could not know of it, nor of the stance and the pigdog.

### 2. Nobody could see who made the game

---

## Solution

1. Nazaré is the main film and the first of the beaches.
2. The wave of 9.7 goes to the part about the mark.
3. The part about the surfer shows regular and goofy, and the list of the moves has the pigdog with its film.
4. The footer says who made it, with LinkedIn and GitHub.

---

## Practical Gains

1. **What one sees first**:
   - *Before*: a wave of 4.7 metres.
   - *Now*: a giant of almost 7 metres behind a crowd.

---

## User Stories

- [x] 1. As a visitor, I want to see the biggest wave of the game first, so that I want to try it.
- [x] 2. As a surfer, I want to know that I can ride with my own front foot.
- [x] 3. As a visitor, I want to see what a pigdog is.
- [x] 4. As a visitor, I want to find who made the game.

---

## Implementation Decisions

1. **(user)** The main film is Nazaré. Its button opens the game with Nazaré chosen.
2. **(user)** The barrel is never filmed from inside.
3. **(user)** The 9.7 goes to the mark. **(small choice)** Only its last 13 seconds, from the off the lip to the mark.
4. **(small choice)** The beaches stand two by two, as in the game, Nazaré first.
5. **(user)** The words are "Regular" and "Goofy" in both languages.
6. **(small choice)** The drawings and the steps of all eleven moves are those of version 1.2.0: the game drew its touch buttons anew.
7. **(user)** The footer: "Made by Fagner Moura" with a heart, and the shapes of LinkedIn and GitHub in one stronger colour.

---

## Testing Decisions

- The page in both languages at 1440×900, 1024×768 and on a simulated phone of 390×844, without an error in the console, before and after the publication.
- The button of the main film, in the published game: Nazaré is the chosen beach.

---

## Acceptance Criteria

- [x] 1. The film of Nazaré, its card, the 9.7 at the mark, the stances, the pigdog and the footer stand on the page in both languages.
- [x] 2. What the page shows is in the published game.
- [x] 3. The user approved the look, and the decisions are in `docs/ART_DIRECTION.md`.
- [x] 4. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- The picture of a shared link: it stays as it is.
