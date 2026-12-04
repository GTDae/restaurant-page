# restaurant-page

The Restaurant Page project from [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page), JavaScript course. A three tab site for Die Vuurplek, a made-up wood fire restaurant in the Karoo.

![The restaurant page](docs/screenshot.jpg)

**Live:** https://gtdae.github.io/restaurant-page/

## The point of the project

Practice with ES6 modules, npm and webpack. The HTML file holds only a header with three buttons and one empty `<div id="content">`. Everything a visitor sees is created by JavaScript.

| File | Job |
|------|-----|
| `src/index.html` | The skeleton: nav buttons and the empty content div |
| `src/index.js` | The entry point. Maps each button to a tab module, wipes the content div and runs the right one |
| `src/home.js`, `src/menu.js`, `src/contact.js` | One module per tab. Each exports a single function that builds its tab |
| `src/dom.js` | A small `element()` helper the three tabs share |
| `src/styles.css` | Imported from `index.js`, so webpack bundles it |
| `src/fire.svg` | Imported from `home.js`. Webpack copies it to `dist` and hands back its path |

The menu is an array of data in `menu.js`. Adding a dish is one new line.

## Running it

```
npm install
npm run dev      # dev server on http://localhost:8080 with source maps
npm run build    # minified production build into dist
```

The webpack config is split in three with `webpack-merge`: `webpack.common.js` holds what both builds share, `webpack.dev.js` adds source maps and the dev server, `webpack.prod.js` sets production mode.

## Deploying

`dist` is not committed on `main`. The site is served from a `gh-pages` branch that holds only the contents of `dist`:

```
git checkout gh-pages && git merge main --no-edit
npm run build
git add dist -f && git commit -m "Deployment commit"
git subtree push --prefix dist origin gh-pages
git checkout main
```

## Checked

Headless Chrome over http against the built site: each tab shows its own heading, only one tab is in the content div at a time, the current button is marked, and the image loads. Menu tab screenshot looked at.

The fire drawing is my own SVG. The restaurant, its menu and its prices are invented.
