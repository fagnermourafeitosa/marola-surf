# Specification: Sharing in One Press, and the Credits

- **Specification ID**: 008
- **Date**: 2026-12-27
- **Slug**: sharing-in-one-press-and-the-credits
- **Status**: Implemented
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md), which brought the credits in the footer. [005 — He Reacts, and His Wave Travels](005-2026-12-27-he-reacts-and-his-wave-travels.md), which brought the shared video. This one replaces the words beside it. [007 — One Session in the Game](007-2026-12-27-one-session-in-the-game.md), on which it is built.
- **Art Direction**: [Sharing takes one press](../docs/ART_DIRECTION.md#sharing-takes-one-press), [The credits in a panel](../docs/ART_DIRECTION.md#the-credits-in-a-panel).

---

## Context & Background

Since the page was made, the game has changed how a wave is shared: one press, right after the film, and the move is kept too. The page still says that one has to save first, and shows the old panel.

---

## Problem Statement

1. The strip of film shows the old panel, with a button to save and none to share, and the words beside the shared video say "save the move" first.
2. The credits are one long line of small letters at the end of the page, hard to read.

---

## Solution

The picture of the panel is taken again, and the words say what is true now. In the footer one small word, *Credits* / *Créditos*, opens a panel with the credits, one below the other.

---

## Implementation Decisions

1. **(user)** The part about film and sharing shows the game as it is now. The panel speaks the language of the page. The shared video itself has not changed, and its film stays.
2. **(user)** The credits open from a small link in the footer, in a panel, in good order.
3. **(proposal)** Each credit says what it is, who made it and under which licence, with the links of today. The panel also says that all three were changed for the game: the licences ask for it.
4. **(proposal)** The panel looks and closes like the one of the coffee: with its button, with Escape, and with a press beside it.

---

## Acceptance Criteria

- [x] 1. The picture and the words about sharing show the panel of the published game, in both languages.
- [x] 2. The panel of the credits holds all three with their links, in both languages, and opens and closes with a finger, a mouse and the keyboard.
- [x] 3. Both languages on a wide window and on a simulated phone, without an error in the console.
- [x] 4. The user approved the look, and the decisions are in `docs/ART_DIRECTION.md`, with pictures before and after.

---

## Out of Scope

- The films of the page.
