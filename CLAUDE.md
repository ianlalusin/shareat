# POS — agent notes

## `sev5_advanced` is the live branch

- `sev5_advanced` is what the stores run. `main` is NOT the POS release branch.
- A push (or merged PR) to `sev5_advanced` goes live on its own:
  - the web app auto-deploys (Firebase App Hosting, per Ian 2026-12-05; the branch is set in the Firebase console, not in this repo);
  - GitHub Actions builds the tablet APK (`.github/workflows/build-apk.yml`, on changes to `src/**`, `android/**`, `capacitor.config.*`, `package*.json`, `next.config.mjs`, `scripts/**`).
- The tablet UI is bundled into the APK (`capacitor.config.ts` has no `server.url`), so a client-side change reaches tills only after the new APK is installed on them.
- So: never push or merge to `sev5_advanced` without Ian's go-ahead. Work on a branch and open a PR into `sev5_advanced`.
