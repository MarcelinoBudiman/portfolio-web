# The Living Grimoire: Marcelino Budiman Portfolio Design

Date: 2026-12-07
Owner: Marcelino Budiman
Stack: React + Vite + TypeScript + Framer Motion + HTML5 Canvas

## 1. Purpose & Audience
Personal brand portfolio for Marcelino Budiman, a Jakarta-based iOS Developer (4+ years of experience, Apple Developer Academy @ BINUS graduate, PT XL Axiata TBK). The primary goal is memorable creative-developer storytelling and craft, backed by verified production iOS engineering milestones.

## 2. Anti-Slop Direction & Dials
- ENERGY: 3 (Bold creative developer portfolio with bespoke mascot and chapter spells)
- RHYTHM: 3 (Distinct editorial composition per chapter; no uniform card grids, no bento mosaic, no fake terminal)
- MOTION: 3 (Choreographed owl flight and 650ms signature spell transitions; respects `prefers-reduced-motion` and includes a visible Pause Motion control)

### Purpose-Gate Reasons (R-31)
- Palette: Midnight Study (`#0F1424` ink, `#171E33` elevated desk, `#F4EDE1` warm ivory, `#E6B35A` lantern gold) plus Daylight Parchment toggle (`#F6F0E4` parchment, `#1E2230` ink, `#8A5A12` aged brass). Optic cyan (`#5CE1E6` dark / `#0D6E7A` light) is reserved strictly for Oculus's cybernetic eye and circuit-rune details. Every foreground/background pair is verified at 5.21:1 to 15.75:1 (WCAG AA).
- Typography: `Fraunces` (warm storybook serif for headings), `Plus Jakarta Sans` (readable editorial body), and `IBM Plex Mono` (used only for real iOS technical tokens, metrics, and identifiers).
- Glow & Shadow: Glow is capped at Oculus's lantern and cybernetic optic lens only (R-13). Shadow marks only elevated surfaces such as the floating tour dialogue card and active modal/sheet (R-12).
- Illustrations: Bespoke hand-crafted multi-part animated SVG for Oculus (arcane-cyborg owl scholar) directly tied to Marcelino's story of tech craft, curiosity, and magic (R-22).

## 3. Mascot & Spell System
- **Oculus (Arcane-Cyborg Owl Scholar):** Tiny round owl in a stitched scholar's robe holding a brass lantern-staff. Left face: warm feathers and sleepy amber eye. Right face: brass-and-indigo cybernetic faceplate with glowing cyan optical aperture that blinks and reacts to interaction.
- **Guided Tour + Free Roam:** Optional 4-stop guided tour ("Start the Owl Tour") with short, characterful commentary from Oculus. All five chapter portals remain directly clickable at any time.
- **Signature Chapter Spells:**
  1. Sanctum (Home): Lantern Starlight Bloom
  2. Grimoire (Projects): Rotating Arcane-Circuit Portal Iris
  3. Chronicle (Experience & Education): Parchment Page Unfurl
  4. Arcana (Craft & Stack): Constellation Circuit Ignition
  5. Owlery (Contact): Wax-Seal Dissolve

## 4. Five Chapters & Verified Content
1. **Sanctum:** Asymmetric editorial intro, Oculus perch, specific CTAs ("Start the Owl Tour", "Inspect the Grimoire"), verified proof strip (4+ years iOS, 99.99% crash-free on AXISNet, 4 App Store launches, 7-semester BINUS CS grad).
2. **Grimoire:** Flagship case study on AXISNet (live App Store link, 99.55% to 99.99% crash-free, 5 new features, Minta Bayarin QRIS driving non-popular SKUs into Top 10 sales, Playground 90% DAU, SwiftUI rejuvenation lead, Unit Tests, DXP SDK + Adapter Pattern migration from MoEngage/Firebase, Lottie ALifeTime revamp, Flutter host app preparation). Filterable archive (All / Live / Case Study / Internal) for Bgle (Korea App Store), SEEDS (Apple Developer Academy), Caffeine Store (internal enterprise), and Finetalk (persistence). Includes real empty/filter feedback states.
3. **Chronicle:** Narrative timeline of PT XL Axiata TBK (Sep 2024 - Present), PT Healstation Indonesia (Sep 2022 - Sep 2024), Apple Developer Academy @ BINUS (Feb 2022 - Feb 2023), BINUS University B.Sc. Computer Science (GPA 3.65, 7 semesters, Database Systems & Mobile Development), plus Freshmen Leader, English Tutor, Student Mentor (6 peers 2.0 to 3.0+), TFI Student Community (Handover President, Mental Health VP), and verified certifications (Apple Developer Academy, Udemy RxSwift).
4. **Arcana:** Two-column editorial breakdown of engineering practice (UIKit + SwiftUI rejuvenation, RxSwift + Combine, MVVM/MVC, Adapter Pattern SDK migrations, Unit Testing & UAT, Lottie, Flutter add-to-app host prep, Firebase & MoEngage).
5. **Owlery:** Direct contact (`Marcelinobudiman47@gmail.com`, copy-email button with status feedback, LinkedIn profile link) plus validated message composer with mailto handoff.

## 5. Git Branching & Deployment
- Feature branches (`feat/scaffolding`, `feat/owl-spells`, `feat/chapters-content`, `feat/a11y-antislop`) branched from and merged into `development`.
- `development` promoted into `release` for verification, then merged into `master` for production.
- GitHub Actions workflow `.github/workflows/deploy.yml` builds Vite production bundle and deploys to GitHub Pages on pushes to `master`.
