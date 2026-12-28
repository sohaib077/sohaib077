# Profile artwork

Every image on the profile is drawn by this folder. To change a word, a date or a project:

1. Edit `content.mjs`.
2. Run `npm install` once, then `npm run build`.
3. Commit the new files in `../assets` and update the matching `alt` text in `../README.md`.

Text is drawn as outlines from [Geist](https://github.com/vercel/geist-font) (SIL Open Font License 1.1), so it looks the same in every browser.

The icons live in `icons.mjs`: brand logos from [Font Awesome Free](https://fontawesome.com) (CC BY 4.0) and [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme) (MIT), everything else from [Lucide](https://lucide.dev) (ISC). Logos belong to their owners.
