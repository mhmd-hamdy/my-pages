# my-pages

My portfolio page. It is a small React app, so the page you are looking at is also the
sample: routes, components and styling all in the open in this repo.

![The portfolio page](docs/screenshot.png)

## What is on it

- Who I am and what I do, in one line.
- Three projects, each with a screenshot, the stack it uses, and a link to its source. A live
  demo link appears on a card once that project has a URL.
- The tools I work with.
- A contact address and links to GitHub and LinkedIn.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the build at http://localhost:4173
```

## Editing it

Everything personal lives in two places:

- `src/data/projects.js` holds the project list, the contact email, the social links and the
  tools line. Add a project by adding an object to `projects`; set its `demo` field to a URL
  and the card starts showing a live link.
- `src/assets/portrait.jpg` is the photo.

## Deploy

The repo is set up for GitHub Pages. `.github/workflows/deploy.yml` builds the app and
publishes `dist/` on every push to `main`. To turn it on: Settings, Pages, Source: GitHub
Actions, then push to `main`.

`vite.config.js` sets `base: './'`, so the built asset paths are relative and the same build
works whether it is served from `mhmd-hamdy.github.io/my-pages/` or from a domain root.

**Live link:** not deployed yet. It goes here once Pages is switched on.

## Files

```
index.html                 the shell
vite.config.js             base './' for GitHub Pages
src/main.jsx               entry
src/App.jsx                header, hero, stack, work, contact, footer
src/styles.css             all styling
src/data/projects.js       projects, contact email, links, tools
src/assets/portrait.jpg    the photo, compressed to 57 KB
public/screenshots/        one screenshot per project card
public/favicon.svg
.github/workflows/deploy.yml
docs/screenshot.png        the image at the top of this README
```

## Image sizes

The old version of this page shipped a 5 MB PNG and a 917 KB photo. Both are gone: the photo
is now a 57 KB JPEG at 720px, the screenshots are 92 to 207 KB each, and the favicon is an
SVG. The whole build is under 600 KB including the JavaScript.
