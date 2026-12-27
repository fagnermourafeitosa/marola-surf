# Specification: One Wording for WhatsApp

- **Specification ID**: 009
- **Date**: 2026-12-27
- **Slug**: one-wording-for-whatsapp
- **Status**: Implemented
- **Art Direction**: [One wording for WhatsApp](../docs/ART_DIRECTION.md#one-wording-for-whatsapp).
- **Related Specification**: [005 — He Reacts, and His Wave Travels](005-2026-12-27-he-reacts-and-his-wave-travels.md), which brought the green button. This one replaces its words at the top.
- **Art Direction**: written when the user approves the page.

---

## Problem Statement

The green button says one thing at the top of a computer, another at the top of a phone, and a third at the end of the page.

---

## Solution

It says the same everywhere: *WhatsApp it* / *Manda no zap*.

---

## Implementation Decisions

1. **(user)** The same language on a computer and on a phone.
2. **(user)** "Manda no zap" is the better one of the three.
3. **(small choice)** In English "WhatsApp it": "Send it on WhatsApp" does not fit at the top of a phone.
4. The sign, the green, the link and the sentence that goes with it stay.

---

## Acceptance Criteria

- [x] 1. The button has the same words at the top and at the end, on a computer and on a phone, in both languages.
- [x] 2. The top fits on a phone 360 wide, without an error in the console.
- [x] 3. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after.

---

## Out of Scope

- The button of the coffee.
