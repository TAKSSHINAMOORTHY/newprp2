# Taksshinamoorthy V T’s portfolio

The planet has nine stations. Choose **Ride the train**, use the arrow keys or tap a building. The driver’s seat offers a continuous loop. **Express** opens a printable portfolio at `/#/text`, which also serves as the fallback when WebGL is unavailable.

## Run and verify

Use Node 22 or newer and Google Chrome for the browser tests.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate `dist/`, `npm run preview` to serve the production build locally, and `npm test` after building. The tests run against a temporary lantern queue.

## Edit the site

- `src/portfolio.js` contains personal details, experience, education, projects, achievements, skills, and gallery captions. Each project maps to a file under `public/gallery`.
- `src/journey.js` sets the track, station positions, and animation timings. Two project models share the platform. All six projects have cards.
- `src/Landing.jsx` and `src/Planet.css` control the welcome panel. Other interface text lives in `src/labels.js`.
- Replace `public/photo.png` with a square portrait on a transparent background, and `public/resume.pdf` with the latest résumé. The title and sharing metadata are in `index.html`. The preview image is a 1200 × 630 screenshot of the landing page.

## Contact and hosting

The postcard form prepares a draft for the visitor to send in their email app. To accept submissions directly, set `VITE_POSTCARD_ENDPOINT` to your own public HTTPS form endpoint before building. It should accept JSON with name, email, message and _subject and return a successful HTTP status. Keep private credentials out of VITE variables.

The Vite development and preview servers store notes in a private `.lanterns` directory. To view pending messages, run `npm run lanterns`. Approve with `npm run lanterns -- approve ID` or reject with `npm run lanterns -- reject ID`. Only approved messages appear publicly.

For Vercel, deploy the project root with the Vite preset. The function in `api/lanterns.js` needs `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in the server environment. Export the same two variables in your local shell when moderating the hosted queue. A static upload of `dist/` alone omits the lantern API.

## Source notes

The scene, animations, interface styles and train icons are adapted from the public browser assets of [Anshika Pandey’s portfolio](https://pandey-anshika.vercel.app/). The renderer and some UI modules retain compiled code. This project does not include the original repository or its private backend. No reuse license for the reference design was verified. Confirm permission before public distribution.

The portrait comes from [Taksshinamoorthy’s GitHub profile](https://github.com/TAKSSHINAMOORTHY). The résumé, artwork and portfolio information come from the existing Taksshinamoorthy portfolio. Library and font notices are under `public/licenses/`.

## GitHub Pages

Run `npm run build:pages` for the GitHub Pages deployment at https://taksshinamoorthy.github.io/newprp2/. The gh-pages branch holds the contents of dist. On this static host, lanterns are private to the current browser and postcards open the visitor’s email app.
