# Specification: The Way In on a Phone

- **Specification ID**: 014
- **Date**: 2026-12-27
- **Slug**: way-in-on-a-phone
- **Status**: Implemented
- **Related Specification**: [012 — A Quieter Cover](012-2026-12-27-quiet-cover.md), the cover it stands on.
- **Art Direction**: [The way in on a phone](../docs/ART_DIRECTION.md#the-way-in-on-a-phone).

---

## Problem Statement

Since version 1.15.0 the game has the whole screen on a phone. The page did not say so, its three pictures of a phone were older than the closer camera, and "Open the link and you are in the water" is no longer true on an iPhone.

---

## Solution

On a phone one large button at the top of the cover leads into the game, with its icon. The pictures and the sentence in "In your pocket" are new.

---

## Implementation Decisions

1. **(user)** The way in stands at the top, where a phone sees it first, and only on a phone.
2. The button leads to the game, and the game says what each phone needs. The page shows no steps: an icon that is made from here would lead to this page and not to the game.
3. On a computer and on a tablet the cover stays as it was.
4. The three pictures come from version 1.15.0: a move, the paddling and the barrel of the first wave.
5. The sentence says how it goes on an Android and on an iPhone.

---

## Acceptance Criteria

- [x] 1. On a phone, upright and on its side, the button is in the first screen and covers neither his face nor the menu.
- [x] 2. On a computer and on a tablet it is not there.
- [x] 3. The page works in both languages without an error in the console.
- [x] 4. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after.

---

## Out of Scope

- The films of the page.
