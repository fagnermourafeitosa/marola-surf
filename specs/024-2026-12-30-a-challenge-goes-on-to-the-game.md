# Specification: A Challenge Goes On to the Game

- **Specification ID**: 024
- **Date**: 2026-12-30
- **Slug**: a-challenge-goes-on-to-the-game
- **Status**: Implemented
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md)
- **Art Direction**: none. Nothing on the page changes.

---

## Problem Statement

The link that goes along with a shared video now says `marola.online`, as the user decided. That address is this page, which knows no challenge: a friend would land here, without the beach and without the points to beat.

---

## Solution

An address with `beach` is taken on to the game, with everything it says, before the page is shown. The way back does not stop here. Every other address shows the page as before.

---

## Acceptance Criteria

- [x] 1. `/?beach=…&challengeMove=…&challengePoints=…` ends at the game with the same words, in English and in Portuguese.
- [x] 2. `/`, `/pt/` and an address with other parameters show the page.
- [x] 3. No error in the console.
- [ ] 4. The published page does the same. *It can only be seen after the publication.*

---

## Out of Scope

- A visit that goes on to the game is not counted here. The game counts it.
