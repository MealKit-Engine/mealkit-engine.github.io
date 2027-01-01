# MealKit Engine site

The source of [mealkit-engine.github.io](https://mealkit-engine.github.io/): a static site made with [Astro](https://astro.build/) and Tailwind CSS, in English (`/`) and Korean (`/ko/`).

## Work on it

```
npm ci --ignore-scripts
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

On Linux with this folder on an NTFS drive, run `sh setup.sh` instead of `npm ci` (the reason is in the script), and again after a package change.

| Path | What |
|---|---|
| `src/i18n.js` | All page text and the list of languages |
| `src/data.js` | Links |
| `src/components/` | The pages (`HomePage`, `LearnPage`, `DownloadPage`); their sections are in `widgets/` |
| `src/styles/base.css` | Colors and sizes. Everything is in rem, so `html { font-size }` scales the whole site |
| `src/assets/images/` | Pictures from the engine's and the tools' `--capture`. Keep local paths and user names out of them |

A new language needs an entry in `languages` and `text` (`src/i18n.js`), its pages under `src/pages/<language>/`, and its place in `src/data.js`, `src/layouts/Layout.astro` and `astro.config.mjs`.

The frame time on the Learn more page was measured with the sandbox sample (Linux, 2026-12-25). Measure it again with `sandbox --benchmark` after a large renderer or physics change.

## Download page

`src/scripts/download.js` reads the release index that MkManager uses (`index.json` in [MealKit-Releases](https://github.com/MealKit-Engine/MealKit-Releases), format 1), so a new release needs no change here. `public/index.json` is a copy for visitors without JavaScript or when the index can't be reached; refresh it now and then.

Links to `/#os=linux` and the old site's other `#` links lead to the download page.

## Publishing

`.github/workflows/site.yml` builds pull requests, and builds and publishes every push to `main`. The repository's Pages source has to be "GitHub Actions".
