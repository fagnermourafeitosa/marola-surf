# Specification: Pipeline Looks Out to Sea

- **Specification ID**: 028
- **Date**: 2026-12-30
- **Slug**: pipeline-looks-out-to-sea
- **Status**: Waiting Approve
- **Related Specification**: [025](025-2026-12-30-new-sea-on-the-page.md), [027](027-2026-12-30-every-tube-spits.md)
- **Art Direction**: [Pipeline looks out to sea](../docs/ART_DIRECTION.md#pipeline-looks-out-to-sea)

---

## Context & Background

In the next version of the game there is no land behind the wave of Pipeline, only the open sea, and an albatross and a frigatebird fly there.

---

## Problem Statement

The page shows nothing of it. The barrel under *The wind plays too.* still has the old hills and houses of Pipeline behind it.

---

## Solution

Three films are recorded again at Pipeline as it is now, with the same surfers and the same moves. The carve, the only move without a film, gets one.

---

## Implementation Decisions

1. **(user)** The three are those under *She carries you. Or she drops you.*, *The wind plays too.* and *Then the mark falls*.
2. The barrel is the very same wave as before: 6.2 seconds, +449.
3. The 360 was at the Arpoador and the mark at Cacimba do Padre. Both are at Pipeline now, on new waves, each with a spit that comes by itself.
4. The mark is 9.5, for a barrel of 7.7 seconds and five off the lips, on a wave of 3.8 metres. Its words follow, in both languages.
5. **(user)** The barrel among the moves shows the same new film. The carve had only its drawing: it is filmed at Pipeline too, with the keys that the page teaches, on a wave where it is worth +168.
6. Files keep their names, their sizes and their lengths.
7. The page is published together with the version of the game that has this Pipeline, not before: what the page shows is in the published game.

---

## Testing Decisions

In the browser, on a wide window and on a simulated phone, in both languages, with pictures as evidence.

---

## Acceptance Criteria

- [x] 1. The three films, and the picture each one begins with, show Pipeline with the open sea, wide and square. Every one of the eleven moves has a film.
- [x] 2. Every number and beach in the words is the one of its film, in both languages.
- [ ] 3. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`. **Missing:** the approval. The decision is written.
- [x] 4. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- The film of the giant, the card of Pipeline and the pigdog, which were recorded at the old Pipeline too.
- The past launches of the surf report, which are history.
