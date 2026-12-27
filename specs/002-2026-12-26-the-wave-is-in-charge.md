# Specification: The Wave Is in Charge

- **Specification ID**: 002
- **Date**: 2026-12-26
- **Slug**: the-wave-is-in-charge
- **Status**: Implemented
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md)
- **Art Direction**: [The wave is in charge](../docs/ART_DIRECTION.md#the-wave-is-in-charge)

---

## Context & Background

Under "There is no trick button" the page has three parts, each with a clip. They said that the player surfs, that the water pushes the board, and that no wave comes twice.

---

## Problem Statement

### 1. The words were about the player

They spoke of keys, weight and the names of the moves. What makes the game what it is, few and simple controls and a wave and a wind that decide, stood in the second place.

---

## Solution

1. The title goes on with a second sentence: "The wave is in charge."
2. The three parts tell one thing each: few controls, the force of the wave, the wind.

---

## Practical Gains

1. **What the game is about**:
   - *Before*: a visitor read how the moves get their names.
   - *Now*: a visitor reads that the controls are few and that the wave decides.

---

## User Stories

- [x] 1. As a visitor, I want to know at once that the controls are simple and that the wave decides, so that I want to try it.

---

## Implementation Decisions

1. **(user)** The first sentence stays. The words value simple controls, and the wave, its force and the wind.
2. **(proposal)** The words, in both languages, which the user saw on the page before the approval:
   - There is no trick button. **The wave is in charge.** / Não existe botão de manobra. **Quem manda é a onda.**
   - Four directions, one button and a brake. / Quatro direções, um botão e um freio.
   - She carries you. Or she drops you. / A onda te leva. Ou te larga.
   - The wind plays too. / O vento também joga.
3. **(small choice)** The second sentence of the title is yellow and stands on lines of its own.

---

## Testing Decisions

- The part in both languages at 1440×900 and at 390×844, without an error in the console, before and after the publication.

---

## Acceptance Criteria

- [x] 1. The words stand on the page in both languages.
- [x] 2. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.
- [x] 3. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- The clips, the picture of a shared link and the upright films: they stay as they are.
