# Specification: Buy Me a Coffee

- **Specification ID**: 004
- **Date**: 2026-12-27
- **Slug**: buy-me-a-coffee
- **Status**: Implemented
- **Related Specification**: [003 — Nazaré Opens the Page](003-2026-12-27-nazare-opens-the-page.md)
- **Art Direction**: [Buy me a coffee](../docs/ART_DIRECTION.md#buy-me-a-coffee)

---

## Context & Background

The footer says who made the game.

---

## Problem Statement

### 1. Who likes the game has no way to thank its author

---

## Solution

1. A button at the top and one in the footer open a small page with the code of Pix of the author.

---

## Practical Gains

1. **A way to say thanks**:
   - *Before*: none.
   - *Now*: any amount, in a few seconds.

---

## User Stories

- [x] 1. As a visitor on a computer, I want to scan the code with my bank.
- [x] 2. As a visitor on a phone, I want to copy the code, because I cannot scan my own screen.

---

## Implementation Decisions

1. **(user)** The code is the one the author made in the app of the bank, without an amount. Its key is an e-mail address, and the author decided to publish it.
2. **(user)** The button is easy to see, at the top and in the footer, in both languages.
3. **(small choice)** The English page says that Pix needs a bank in Brazil.
4. **(small choice)** The code is drawn anew as `assets/pictures/coffee-pix.svg`. The text that is copied is `COFFEE_PIX` in `page/page-markup.mjs`. Whoever changes one changes the other.

---

## Testing Decisions

- The drawn code is read back from a picture of the page and compared with the code of the bank. The copied text is compared with it too.
- Both languages at 1440×900, 1024×768 and on a simulated phone, without an error in the console, before and after the publication.

---

## Acceptance Criteria

- [x] 1. Both buttons open the small page, and it closes with its button and with a click beside it.
- [x] 2. The drawn code and the copied text are the code of the bank.
- [x] 3. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.
- [x] 4. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- A way to pay from outside Brazil.
