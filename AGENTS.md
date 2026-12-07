---
description: Design, Oculus mascot, Anti-Slop, and Git guardrails for Marcelino Budiman's Living Grimoire portfolio.
---

# Living Grimoire Portfolio Rules

## 1. Typography & Visual Tone
- Never use monospace or robotic fonts (`font-mono`, `IBM Plex Mono`, `monospace`). Use only `Fraunces` (display & italic annotations) and `Plus Jakarta Sans` (body & UI pills).
- Keep copy scannable and low-density: prefer visual impact tiles, 1-sentence summaries, and `<details>` toggles over long bullet walls.
- Preserve WCAG AA contrast in both themes (`midnight` and `parchment`) defined in `src/styles/tokens.css`.
- Run Anti-Slop checks during and after every UI/copy change: zero em dashes, zero buzzwords (`delve`, `seamless`, `leverage`, etc.), 44px+ tap targets, visible keyboard focus rings, and working `Pause` / `prefers-reduced-motion` support.

## 2. Oculus Companion Invariants
- Never replace Oculus with a fixed bottom-right chatbox widget.
- Keep `.roaming-oculus` strictly clamped inside the visible viewport (`OWL_SIZE = 108`), with `.owl-whisper` auto-flipping left/right and above/below so nothing clips off-screen.
- Free-roaming spots must be shuffled and at least `180px` from the previous perch so Oculus never repetitively snaps back to one corner.
- If Oculus lands on readable text (or text scrolls underneath it), it must move away within 2 seconds (`1.45s - 1.5s`).
- Chapter transitions must keep the 4-beat spell choreography: fly to center -> raise lantern-wand -> darken/blur backdrop with hold-still prompt & emerge spell -> glide to a fresh open spot.

## 3. Verified Content & Contact Channels
- Never invent metrics, projects, or testimonials. Source of truth for all content is `src/data/portfolio.ts`.
- Keep all five contact channels active: WhatsApp (`+62 895 1334 8921`), Email (`Marcelinobudiman47@gmail.com`), Phone, LinkedIn, and GitHub.

## 4. Git & iCloud Workspace Hygiene
- Never commit directly to `master` or `release`. Always work on a feature/fix branch off `development`, merge into `development`, promote to `release`, and merge into `master`.
- This workspace is inside iCloud-synced `Documents/`. Always inspect `git status --short` before staging and never commit macOS duplicate conflict files (`* 2.*`).
