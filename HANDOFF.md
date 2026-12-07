# Handoff Guide: The Living Grimoire Portfolio

- **Live Site:** https://marcelinobudiman.github.io/portfolio-web/
- **Repository:** https://github.com/MarcelinoBudiman/portfolio-web
- **Default / Production Branch:** `master` (auto-deploys to GitHub Pages via `.github/workflows/deploy.yml`)
- **Stack:** React 19 + Vite 6 + TypeScript + Framer Motion + HTML5 Canvas

## Quick Start
```bash
npm install
npm run dev      # local preview
npm run build    # type-check + production bundle in dist/
```

## Where Everything Lives
- `src/data/portfolio.ts` : Single source of truth for profile, contact channels, AXISNet & archived projects, experience timeline, education, certifications, and craft pillars.
- `src/components/OculusOwl.tsx` : Animated SVG mascot (`idle`, `walking`, `flying`, `raising`, `casting` poses, pointer-tracking eyes, lantern glow).
- `src/components/FlyingOculus.tsx` : Viewport clamping, shuffled free-roam engine, `< 2s` text-overlap escape, and auto-flipping whisper bubble.
- `src/components/SpellOverlay.tsx` : Darkened blur backdrop, hold-still stage prompts, HTML5 Canvas particle burst, and 5 chapter sigils.
- `src/chapters/` : `SanctumChapter.tsx`, `GrimoireChapter.tsx`, `ChronicleChapter.tsx`, `ArcanaChapter.tsx`, `OwleryChapter.tsx`, and `chapters.css`.
- `src/styles/tokens.css` & `src/styles/global.css` : Midnight Study and Daylight Parchment themes (WCAG AA verified), responsive navigation, and focus styles.
- `docs/plans/2026-12-07-living-grimoire-portfolio-design.md` : Original design specification.

## Common Future Updates
- **Add a new project:** Append a `ProjectEntry` to `PROJECTS` in `src/data/portfolio.ts`. Set `featured: true` only on the flagship spotlight.
- **Update experience or metrics:** Edit `EXPERIENCES` and `PROFILE.proofMetrics` in `src/data/portfolio.ts`.
- **Tune spell timing:** Adjust the 4-beat timers (`420ms`, `720ms`, `940ms`, `1260ms`) in `navigateWithSpell` inside `src/App.tsx`.
- **Tune Oculus roam speed or text escape:** Edit `roamInterval` (`5200ms`) and text-escape timeout (`1450ms`) in `src/components/FlyingOculus.tsx`.

## Deployment Notes
- GitHub Pages uses `build_type: workflow` with the `github-pages` environment pinned to branch `master`.
- Vite uses `base: './'` in `vite.config.ts` so assets resolve cleanly on both `/portfolio-web/` and any future custom domain.
