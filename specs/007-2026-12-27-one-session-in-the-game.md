# Specification: One Session in the Game

- **Specification ID**: 007
- **Date**: 2026-12-27
- **Slug**: one-session-in-the-game
- **Status**: Waiting Approve
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md). This one replaces the order of its decision 6, and the place of the phone in its decision 24. [006 — The Clean First Wave, and the Glitches](006-2026-12-27-clean-first-wave-and-the-glitches.md), on which it is built.
- **Art Direction**: [The Story](../docs/ART_DIRECTION.md#the-story). The decision with its pictures is written when the user approves the page.

---

## Context & Background

The page grew part by part. It begins strongly, and then it is a catalogue. Nothing says which story it tells, or what a part is there for.

---

## Problem Statement

1. The controls of the phone come before one knows why the game is different.
2. The controls are in two places: the phone in the third part, the keyboard in the twelfth.
3. The giant, the second great picture, stands between the list of the moves and the choice of the hour.
4. The choice of the hour is a setting, and interrupts the action.
5. The keyboard comes right after "Send your wave", when one wants to play or to send it.

---

## Solution

The page is one session in the game: one wants it, sees that it is different, makes it one's own, rides a wave, and goes.

| Act | Part | What the visitor feels |
|---|---|---|
| I want it | 1. Cover | It is free and opens now |
| | 2. Nazaré | Look at that |
| It is different | 3. There is no trick button | I have never seen a game like this |
| | 4. In your pocket, with the keyboard | I can do it |
| It is mine | 5. Pick your beach | I want to surf there |
| | 6. Choose the hour | In this light |
| | 7. Make him yours | This is me |
| My wave | 8. Then the horn blows | A giant is coming |
| | 9. Moves | What do I do on it? |
| | 10. Then the mark falls | What was it worth? |
| | 11. Watch it again, and send your wave | My friend has to see this |
| Go | 12. The glitches | Now I am curious |
| | 13. Your wave is coming | Play, or send it to a friend |

---

## User Stories

- [x] 1. As a visitor, I want each part to answer what the one before made me ask, so that I go on.
- [x] 2. As a visitor, I want to know why the game is different before I learn how it is played.
- [x] 3. As a visitor, I want to find all controls in one place.

---

## Implementation Decisions

1. **(user)** The order is the one of the table.
2. **(user)** The phone goes down by one part, below "There is no trick button". That part ends with "four directions, one button and a brake", and the controls come right after it.
3. **(user)** The keyboard stands in the part of the phone.
4. **(proposal)** Who comes with a phone in the hand does not see the keyboard, as in the moves, where he sees only what his thumbs do. The menu left it out for him already.
5. **(user)** The menu of the cover follows the order of the page.
6. **(user)** The story is written into the art direction, and every new part has to say what it is there for.
7. **(proposal)** Words, films and pictures stay as they are.

---

## Acceptance Criteria

- [x] 1. The parts stand in the order of the table, in both languages.
- [x] 2. The menu follows the page, and every item goes to its part.
- [x] 3. The story is in `docs/ART_DIRECTION.md`.
- [x] 4. Both languages on a wide window and on a simulated phone, without an error in the console.
- [ ] 5. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after. *Missing: the answer of the user.*

---

## Out of Scope

- New parts, new films, new pictures.
- To make a part shorter or to take one away.
