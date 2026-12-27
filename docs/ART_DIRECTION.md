# Art Direction

How the page of Marola looks, and every decision about it, newest first. The table is the index; each decision links to its description, with pictures of the page.

## Premise

**Whoever opens the page is already in the game.** It looks like its opening screen, and it wants to be played and sent on. A picture that does not make one want to surf does not belong here.

## Design System

It is the one of the menu of the game. The page has no colours or letters of its own.

### Colours

| Name | Value | For |
|---|---|---|
| `--ink` | `#12060d` | outlines, hard shadows, letters on yellow |
| `--sun` | `#ffc53a` | the only accent: the chosen thing and the main button |
| `--cream` | `#fff3d6` | text, the light line round a frame |
| `--peach` | `#ffd9a0` | small labels |
| `--wine` | `rgb(38 9 19 / .985)` | the inside of a panel |
| teal | `#17b3a6`, `#0b8f96` | the wave in the drawings of the moves |
| sunset | `#f0503f`, `#ff8a3d`, `#ffb84a` | the sky in the drawings of the moves |

### Letters

* **The loud voice**, for titles, menu, buttons and names: italic, weight 800, capitals, `"Avenir Next Condensed", "DIN Condensed", "Arial Narrow", Impact, sans-serif`, with a hard shadow of ink down to the right.
* **The quiet voice**, for running text: weight 500, `"Avenir Next", Avenir, "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif`.

### Shapes

* **The yellow plate:** a stripe with both ends cut at an angle, behind the chosen word and the main button. It runs in from the left.
* **The frame:** wine inside, an edge of ink, a line of cream, an edge of ink again, and a hard shadow. No round corners, no blur.
* **The key:** cream, with a darker lower edge, so that it looks like one to press.
* **The cover:** the bay at sunset behind, the surfer with his board on the right, logo and menu on the left.

### Pictures

* `assets/brand/marola.svg`, the logo; `assets/title/`, bay and surfer of the cover; `assets/beaches/`, the card of each beach.
* Pictures and films come from the running game, in the light and with the shouts it has.

## To add a decision

An art decision is any choice about how the page looks: layout, picture, film, colour, letters, movement, share picture. It counts also when the user decides to keep something as it is.

1. **Take the "before" picture first**, in the browser, before you change anything.
2. **Make the "after"** with the same window and the same place on the page.
3. **Show both to the user** and wait for the answer. Only the user takes an art decision.
4. **After the yes, in the same step:** save the pictures in `docs/assets/art-direction/<decision-slug>/` as `before.webp` and `after.webp`, add a row on top of the table, write the description (the problem, the decision, the pictures), and link decision and specification to each other.

Rules:

* **No decision without a picture.** When there was nothing before, write that and show the one picture.
* Before you change something visual, read the decisions about it. The most recent one prevails.
* Do not rewrite an old decision. A new one that replaces it gets its own row, and each links to the other.
* No personal data in the pictures.

## Decisions

| Date | Problem | Decision | Specification |
|---|---|---|---|

None yet.
