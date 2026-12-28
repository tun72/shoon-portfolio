# Shoon Lae Htoo | Portfolio

A React and Vite portfolio for a junior software engineer. The site presents nine projects, each with three original application captures, a technical summary and a public source link. All fonts, screenshots, the portrait and the supplied CV are bundled locally.

## View the site

The packaged version includes a local preview. Extract the folder first, then open [dist/preview.html](dist/preview.html) in a browser. Keep the other files in the same folder structure. External profiles and repository links require an internet connection.

## Develop

Use Node.js 22.12 or newer and npm. Run these commands from the portfolio folder.

```sh
npm ci
npm run dev
```

Open the local address shown by Vite. No database, account or environment variables are needed.

## Check and build

- `npm test` builds the site and checks it in headless Google Chrome using Playwright. Tests use a temporary local server on port 4186. To use Playwright Chromium instead, run `npx playwright install chromium` and then `PLAYWRIGHT_CHANNEL=chromium npm test`.
- `npm run build` creates the production site in `dist/`. Serve that directory over HTTP with `npm run preview`. Relative URLs support either a domain root or a subdirectory.
- `npm run offline` builds the site and adds `dist/preview.html` for local viewing without a server. Run this command last if you want the offline preview, as each new build clears `dist/`.

## Edit the portfolio

- [src/content.js](src/content.js) holds the profile, skill groups, services, qualifications and ordered project list. The first six projects appear initially. Each slug matches a public repository under ShoonLH.
- [src/App.jsx](src/App.jsx) contains the introduction, navigation and contact form. [src/Projects.jsx](src/Projects.jsx) contains project browsing, screenshot galleries and shared dialogs.
- [src/styles.css](src/styles.css) defines the layout and both color palettes. The site follows the device theme until a visitor uses the sun or moon button. The browser remembers that choice in local storage when available. The portrait uses a display filter to soften the studio background. The source JPEG remains unchanged.
- [src/dialog.css](src/dialog.css) keeps each popup title and close button fixed above its scrolling content. The underlying page stays in place. Only the close button dismisses the popup, including when activated with Enter or Space.
- [public/images/projects](public/images/projects) contains the coursework screenshots. For each project, the filename is the repository slug followed by a hyphen and its one-based screenshot number. Update the caption at the same time as the image.
- [public/shoon-lae-htoo-cv.pdf](public/shoon-lae-htoo-cv.pdf) is the supplied three-page CV. After replacing it, run `npm run offline` to refresh both the regular download and the embedded copy.
- [src/revealOnScroll.js](src/revealOnScroll.js) triggers the entrance effects in [src/motion.css](src/motion.css) once per item. Small screens use a short reveal with the portrait and its decorations moving together. Larger screens with a pointer and scroll timeline support also use parallax. Reduced motion disables the effects and smooth scrolling.
- The top progress bar in [src/App.jsx](src/App.jsx) follows the page position even with reduced motion. It recalculates when the viewport or page height changes.
- [public/notices.txt](public/notices.txt) includes licenses and credits for the interface dependencies.

## Contact and privacy

The contact form checks required fields and prepares a draft in the visitor’s default mail app. The visitor reviews the message and sends it. The site has no message storage, analytics or delivery service. If there is no mail handler, the email address is visible and can be copied manually.

The supplied CV contains a phone number. Publishing this build makes it available to anyone who downloads the PDF. The contact section lists email, LinkedIn and GitHub.

The site is prepared for local review. Before making it public, review the screenshots for redistribution rights, especially the travel and automobile photographs.

## Confirmed scope

[Specification, revision 1](.craft/portfolio/specification.md) · [Content model, revision 1](.craft/portfolio/data-model.md)

The subsequent request to replace the résumé with the supplied CV supersedes the one-page and phone exclusion requirements in S3 and A2 of revision 1.

The later request for close-button-only popups supersedes the Escape and backdrop behavior in S14, A5 and A6. Returning focus to the original card still applies.
