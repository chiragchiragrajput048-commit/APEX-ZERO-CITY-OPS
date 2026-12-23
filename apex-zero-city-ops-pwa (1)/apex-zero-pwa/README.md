# APEX ZERO: CITY OPS — PWA + GitHub Pages deployment

This package contains the original game files and PWA setup, plus a GitHub Actions workflow to publish the repository root to Pages.

## Upload
1. Extract this ZIP.
2. Upload **all contents** into the repository root, not inside another nested folder. `index.html` must be at the top level beside `game.js` and `style.css`.
3. Commit/push to the `main` branch.

## Publish with GitHub Actions (recommended)
1. Repository → Settings → Pages.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push the files to `main` (or open Actions and manually run `Deploy APEX ZERO PWA to GitHub Pages`).
4. Wait for the workflow to finish with a green success check.
5. Open the exact Pages URL shown in Settings → Pages / the workflow deployment output.

## Common 404 causes
- Opening the wrong URL. A project site usually uses `https://USERNAME.github.io/REPOSITORY/`, not `https://USERNAME.github.io/`.
- `index.html` uploaded inside a subfolder rather than repository root.
- Pages configured for a branch/folder that does not contain the site, or deployment workflow has not completed.
- Repository name or username in the URL is misspelled.

## PWA files
- `manifest.webmanifest`
- `sw.js`
- `pwa-register.js`
- `icons/`
- `.github/workflows/deploy-pages.yml` (publishes root files to Pages)

`game.js` and `style.css` are preserved unchanged. PWA metadata and service-worker registration are the only changes in `index.html`.

Open the deployed HTTPS site online once to cache the app shell and CDN dependencies before trying offline use.
