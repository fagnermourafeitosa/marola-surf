# Specification: The New Sea on the Page

- **Specification ID**: 025
- **Date**: 2026-12-30
- **Slug**: new-sea-on-the-page
- **Status**: Implemented
- **Related Specification**: none
- **Art Direction**: replaces the films and pictures of [The surfers of today](../docs/ART_DIRECTION.md#the-surfers-of-today). Its own decisions: [The new sea on the page](../docs/ART_DIRECTION.md#the-new-sea-on-the-page) and [The last launch on the cover](../docs/ART_DIRECTION.md#the-last-launch-on-the-cover).

---

## Context & Background

Since version 4.0.0 each beach has its own wave, its own sea and its own wind. Every film and picture of the page is older than that.

---

## Problem Statement

The page shows a sea that the game no longer has: no wind on the water, no curtain of water off the crest, no foam that lies on the wall. Some pictures show a beach that has left the game.

---

## Solution

Every film and picture with the sea in it is recorded again in the game of today, in the same place and of the same size.

---

## Implementation Decisions

1. **(user)** The same surfer, the same clothes and the same moves as before. Where something can be better, it is made better.
2. **(user)** The wind alternates from picture to picture, also at the same beach, so that one sees all it does: from the land the wall is smooth and the crest lets go a curtain of water, from the sea the water is wrinkled, along the beach half as much. The side of the wave and the hour alternate too.
3. **(user)** On the open roadmap the pictures of past launches stay as history. Only the one at the top is of today. The launch of 4.0.0 has its picture already, so the opening picture of that page is the one that changes.
4. **(user)** The pictures of the beaches inside the game are taken again as well. They are a change of the game's repository.
5. **(proposal)** What was filmed at the beach that left the game moves to Itaúna and to the Arpoador.
6. Files keep their names. Numbers and beaches in the words of the page follow the new films, in both languages.
7. What has no sea of the game in it stays: the painted cover, the drawings of the boards, the screens where one makes a surfer.
8. **(user)** The cover of the page shows the last launch, as the cover of the game does: its picture, its headline and its button, which opens the game at that beach. It is the newest release with a picture in `page/roadmap-entries.mjs`, so the next launch takes its place by itself. A phone held upright does not show it.

---

## Testing Decisions

In the browser, on a wide window and on a simulated phone, in both languages, with pictures as evidence.

---

## Acceptance Criteria

- [x] 1. No film or picture of the page shows the old sea, except the past launches of the roadmap.
- [x] 2. The three winds and both sides of the wave can be seen on the page.
- [x] 3. Every number and beach in the words is the one of its film.
- [x] 4. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.
- [x] 5. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.
- [x] 6. The last launch stands on the cover, in both languages, on a wide window, and covers no face and no item of the menu. On a phone held upright it is not there.

---

## Out of Scope

- The words of the page that do not depend on a film, and the past launches of the roadmap.
