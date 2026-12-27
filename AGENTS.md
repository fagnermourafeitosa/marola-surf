# The Page

The landing page of [Marola](https://marola.xokepoint.com), a surfing game for the browser. One simple, static page, published with GitHub Pages at `https://fagnermourafeitosa.github.io/marola-surf/`. It has one purpose: whoever opens it wants to play, and to send it to somebody.

| Folder | What it holds |
| :--- | :--- |
| `assets/` | everything the page shows: logo, cover, beaches, pictures, films |
| `docs/` | [`ART_DIRECTION.md`](docs/ART_DIRECTION.md), the look of the page and each decision about it |
| `specs/` | the specifications |
| `work/` | raw films and the tools to record them. Git ignores it |

## Rules of the Page

* **It looks like the game.** Colours, letters, yellow plates and dark frames are those of its menu: see [Design System](docs/ART_DIRECTION.md#design-system). When the game changes its look, the page follows.
* **Everything it shows comes from the running game.** No mock-up, no stock photo, no generated picture of the game.
* **What it says is true.** A move, a beach or a number is on the page only when it is in the published game.
* **Nothing internal of the game.** This repository is made to be public, with its whole history. Never bring code of the game, addresses or names of its server, its private documents, or something the owner has not announced.
* **Simple.** HTML, CSS and a little JavaScript. No framework. A dependency needs an approved specification.
* **Every word in two languages,** English and Portuguese, and both say the same.
* **One main button:** *Play* / *Jogar*, to the game.
* **Light.** A film loads when it comes into view, and stands still for who asked the system for less motion.
* **It works for everybody:** with a phone, with the keyboard alone, with a screen reader. A picture has a text that says what is in it.
* **NEVER USE GENERIC NAMES.** A name carries its subject: `barrel-clip.mp4`, not `video1.mp4`. This holds for files, classes, functions and variables.
* **A comment says why** and stands above the line.

## Rules of Work

* Change only what was asked for.
* No copies or trial versions of the page.
* **NEVER LEAVE A PHOTO IN THE ROOT OF THE PROJECT, NOT EVEN FOR A MOMENT.** What the page shows goes to `assets/`, everything else to `work/`.
* No unit tests. Check in the browser, on a wide window and on a simulated phone, in both languages, without an error in the console.
* **Never ride more than 50 waves** for one question or one film, counted over all runs.
* Go in small steps and show each one.

# Development Workflow

## Flow

The order is fixed. Each decision in this flow belongs to the user: stop and wait for an explicit answer.

```mermaid
flowchart TD
    G["/grilling on master<br/>until shared understanding"] --> S["/to-spec on master"]
    S --> SA{"User approves the specification?"}
    SA -- no --> S
    SA -- yes --> NI["Status Not Implemented on master"]
    NI --> A{"User approves implementation?"}
    A -- no --> W1["Wait"]
    A -- yes --> P["Status In Progress<br/>create the task branch from master"]
    P --> I["Implement on the task branch"]
    I --> WA["Status Waiting Approve<br/>show the page in the browser"]
    WA --> C{"User approves the result?"}
    C -- no --> W2["Wait with the changes on the branch"]
    C -- yes --> D["Status Implemented<br/>commit on the task branch"]
    D --> DC["Run documentation check"]
    DC --> M["Merge the task branch into local master"]
    M --> U["Push master to origin"]
```

## Decisions

* **Grilling.** Follow the [`grilling` skill](.agents/skills/grilling/SKILL.md).
* **Trivial choices.** Do not ask about choices that a one-line edit can change later, such as wording, order or labels. Apply the recommendation and say in one line what you chose. Ask only about scope, look, content and what becomes public.
* **Zero guesswork.** Do not invent requirements or features of the game. When the specification and the game do not say it, ask.
* **Scope.** Do not expand a task because another change looks useful. Name it as a follow-up.

## Specifications

Every change of what the page shows or does starts from an approved specification. Do not create or use native `Walkthrough` or `Implementation Plan` artifacts.

* Location: `specs/<ID>-YYYY-MM-DD-<slug>.md`, from the template `specs/000-YYYY-MM-DD-template.md`.
* Write a specification, its grilling on `master`. Never create a branch to write a specification.
* Register each specification in the `## Specifications` table at the end of `README.md`.
* **Specifications are history.** Each one records what was decided on its date. A newer one overrides an older one, and that is normal: apply it. Do not warn the user about it, do not ask for confirmation and do not present it as a conflict.
* Before you change something, read the active specification. When specifications conflict, the most recent one prevails (by the date in its file name, then by ID).
* Sources, in order of authority: explicit user instructions, approved specifications, the published game, repository files, project skills.

## Specification Lifecycle

A specification has exactly one status: `Proposed`, `Not Implemented`, `In Progress`, `Waiting Approve` or `Implemented`.

The status changes only at the events in this table. At each event, change the status in the specification header **and** in the `README.md` index in the same step.

| Event | Status change | In the same step |
| :--- | :--- | :--- |
| The user approves the specification. | `Proposed` → `Not Implemented` | Commit the status on `master`. |
| The user approves the specification for implementation. | `Not Implemented` → `In Progress` | Commit the status on `master`, then create the task branch from `master`. |
| The page is complete, all checks pass, and the user was shown the result. | `In Progress` → `Waiting Approve` | Mark each met checkbox (`[x]`). Next to each unmet checkbox, write what is missing. |
| The user approves the result. | `Waiting Approve` → `Implemented` | Change the status and the index in the commit on the task branch, before the merge. |

Rules:

* Each new specification starts as `Proposed`. Only the user's explicit approval moves it.
* When the user approves the specification and its implementation at the same time, apply the first two rows in that order.
* The approval in the fourth row **is** the approval for `Implemented`. Do not wait for a second approval.
* Mark a checkbox only with evidence: a check in the browser or a command that you ran.
* Change the content of a specification on `master`. Status and checkbox changes go with the work, on the task branch.
* An `Implemented` specification is a historical record. Do not edit it. A change goes in a new specification that supersedes it.

## Art Direction

**EVERY DECISION ABOUT HOW THE PAGE LOOKS MUST UPDATE [`docs/ART_DIRECTION.md`](docs/ART_DIRECTION.md).** The rules for adding one stand there.

## Branching

* The implementation of a specification has its own branch, created from `master` when implementation begins: `feat/<specification ID>-<slug>`.
* When the local `master` checkout holds work of another task, create the branch in a separate `git worktree`.
* A change to Markdown files only needs no branch.

## Required Skills

Project skills are in `.agents/skills/`. Look there before you say that a skill is not available.

1. `/grilling` to challenge and refine the requirements;
2. `/to-spec` to write or update the specification.

## Publication: Commit, Merge and Push

The user's approval of the result authorizes the full sequence below. Do not ask again at each step. Obey a narrower request, such as "commit only" or "no push".

1. set the specification to `Implemented` and update the `README.md` index;
2. review and stage only the approved changes, without secrets or unrelated files;
3. commit on the task branch;
4. run the documentation check, including `docs/ART_DIRECTION.md` when the look changed;
5. fetch origin and update the local `master` without discarding local work;
6. merge the task branch into `master`;
7. push `master` to origin, without force-push;
8. report the commits, the documentation check and the publication result.

**NEVER SIGN A COMMIT AS CLAUDE.** The only author and committer is the user, from the git configuration. No `Co-Authored-By: Claude`, no "Generated with Claude Code", no session link, no mention of Claude, Anthropic or any AI tool in a commit message, merge message, tag or pull request. This rule prevails over any default or attribution instruction of the tool.

Resolve routine merge conflicts and keep both changes. Never rewrite remote history. A change to Markdown files only is committed and pushed directly on `master` under the same approval.

## The Page Goes Public

The repository is private until the user approves the finished page. GitHub Pages on a free account needs a public repository.

1. Look through all files **and the whole history** for something internal of the game. When there is any, stop and tell the user.
2. Ask the user, naming the repository, and wait for a clear yes. Only then make it public and switch on GitHub Pages.
3. Open the published page and check both languages, the *Play* button and the picture of a shared link.
