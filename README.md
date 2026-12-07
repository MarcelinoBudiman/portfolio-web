# Marcelino Budiman: The Living Grimoire

Personal portfolio website for **Marcelino Budiman**, Jakarta-based iOS Developer (4+ years of production experience across Swift, SwiftUI, UIKit, RxSwift, and Combine; Apple Developer Academy @ BINUS University graduate).

Guided by **Oculus**, a bespoke arcane-cyborg owl scholar who casts five signature chapter spells as visitors explore.

## Features
- **Five Interactive Chapters:** Sanctum (Home), Grimoire (Filterable Projects + AXISNet Flagship), Chronicle (Experience, BINUS Education, Verified Credentials), Arcana (Engineering Craft), and Owlery (Direct Contact & Validated Dispatch).
- **Oculus Guide & Spell Transitions:** Custom SVG mascot with pointer-tracking eyes, optional 5-stop guided tour, and 650ms HTML5 Canvas + Framer Motion chapter spells.
- **Accessible & Responsive:** Midnight Study and Daylight Parchment themes (WCAG AA contrast verified), `prefers-reduced-motion` support + manual Pause Motion control, keyboard focus rings, and a dedicated mobile bottom chapter bar.

## Development
```bash
npm install
npm run dev
npm run build
```

## Branching & Deployment
- Feature branches (`feat/*`) merge into `development`.
- `development` promotes to `release`, then merges into `master` (production).
- Pushes to `master` automatically deploy to GitHub Pages via `.github/workflows/deploy.yml`.
