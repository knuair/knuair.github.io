# AIR Lab website

Source of https://knuair.github.io/ (AIR Lab, Kyungpook National University).

Plain static HTML/CSS/JS with no build step. Pushing to `main` publishes the site.

## Common edits

| To… | Edit | Then run |
|---|---|---|
| Add or fix a paper | `data/publications.json` | `python3 scripts/render-publications.py` |
| Show a paper card in a news post | add `<!-- related-publications: paper-id --><!-- /related-publications -->` to the post | `python3 scripts/render-publications.py` |
| Add a student's homepage link | `data/student-profiles.json` | `python3 scripts/render-student-links.py` |
| Add a student | a card in `people/student/index.html` with the name between `<!-- profile: Name -->` and `<!-- /profile: Name -->`, plus an entry in `data/student-profiles.json` | `python3 scripts/render-student-links.py` |
| Write a news post | copy a folder in `news/`, prepend the entry to `news/index.html`, update the archive count and `sitemap-0.xml`, and copy only the first five entries into Recent news in `index.html` | — |
| Add a project page | a public repo named `<Project>_site` in the `knuair` organization with GitHub Pages on (see [GradOrient_site](https://github.com/knuair/GradOrient_site)); it is served at `knuair.github.io/<Project>_site/`, and `<Project>` stays free for the code repo. Then link it as the paper's `Project` resource in `data/publications.json` and add the URL to `sitemap-0.xml` | `python3 scripts/render-publications.py` |

Commit the JSON together with the HTML the script regenerates.

## Rules

- Don't hand-edit publication cards or student names in the HTML; the scripts overwrite them.
- The navigation menu is repeated in every page and in the `MobileNavigation` props. Change them together.
- When editing `assets/refinements.css` or `assets/home-sync.css`, update the stylesheet's `?v=` value in every page that loads it. Use the first 12 characters of the file's SHA-256 so returning visitors get the new styles.
- When adding or removing a page, update the navigation and `sitemap-0.xml`.
- The repo is public, so keep unreleased content out of it rather than hiding it with CSS.
