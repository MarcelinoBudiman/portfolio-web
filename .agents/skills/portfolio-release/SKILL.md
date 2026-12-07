---
name: portfolio-release
description: >-
  Use when updating, verifying, and deploying Marcelino Budiman's Living Grimoire portfolio
  through feature branches, development, release, master, and GitHub Pages.
---

# Portfolio Update & Release Workflow

## Steps

1. **Create a branch from `development`**
   ```bash
   git checkout development
   git checkout -b feat/<short-topic> development
   ```

2. **Make targeted edits**
   - Content updates (projects, roles, skills, contact links): `src/data/portfolio.ts`
   - Oculus movement/bounds/text-escape: `src/components/FlyingOculus.tsx` & `src/components/owl.css`
   - Spell visuals & backdrop prompt: `src/components/SpellOverlay.tsx`
   - Chapter layouts: `src/chapters/*.tsx` & `src/chapters/chapters.css`

3. **Build and run the Anti-Slop verification**
   ```bash
   npm run build
   python3 -c "
   import pathlib
   files = list(pathlib.Path('src').rglob('*.*')) + [pathlib.Path('index.html')]
   banned = ['delve', 'tapestry', 'seamless', 'unlock your', 'game-changer', 'revolutionary', 'cutting-edge', 'leverage', 'synergy', 'lorem']
   for f in files:
       if f.is_dir(): continue
       txt = f.read_text(encoding='utf-8')
       assert '\u2014' not in txt, f'Em dash in {f}'
       low = txt.lower()
       assert 'monospace' not in low and 'plex mono' not in low and 'font-mono' not in low, f'Monospace in {f}'
       for b in banned:
           assert b not in low, f'Buzzword {b} in {f}'
   print('ANTI-SLOP AUDIT PASSED')
   "
   ```

4. **Check for iCloud duplicates and promote**
   ```bash
   git status --short
   git add <explicit-paths>
   git commit -m "<type>(<scope>): <summary>"
   git checkout development && git merge --no-ff <branch> -m "merge: integrate <branch> into development"
   git checkout release && git merge --no-ff development -m "release: promote vX.Y.Z to release"
   git checkout master && git merge --no-ff release -m "release: deploy Living Grimoire vX.Y.Z to master"
   ```

5. **Push and verify GitHub Pages**
   ```bash
   git push --all origin
   gh run list --workflow=deploy.yml --limit 1 --json databaseId,status,conclusion
   gh run watch <run-id> --exit-status
   ```
   Confirm `https://marcelinobudiman.github.io/portfolio-web/` returns HTTP 200.
