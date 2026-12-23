# What You Stand For

What You Stand For is a browser-only policy assessment. It maps answers across
governance, economy, world affairs, and culture/social issues to detailed policy
positions and can compare them with historical figure profiles.

## Run locally

The project has no build step or package dependencies. Serve the repository
root over HTTP, then open `index.html`:

```sh
python3 -m http.server 4173
```

Visit `http://127.0.0.1:4173/`. Opening HTML files directly can break browser
features that depend on same-origin scripts and local storage.

## Pages

- `index.html` - project overview and entry point
- `what-you-stand-for.html` - assessment
- `editor.html` - saved and in-progress profiles
- `settings.html` - theme, font, and accessibility settings
- `about.html` - project and methodology information

## Source files

`questions.js` is the active assessment data loaded by both the quiz and saved-
profile editor. It currently contains 80 question entries, including 2 intro
screens; the 112 rendered answer parts include single, double, and multi-part
questions.

- `historical_figures.js` supplies policy profiles used for historical comparisons.
- `profile_storage.js` validates and reads/writes saved profiles.
- `shared_results.js` provides profile encoding and result-sharing behavior.
- `theme.js` defines the color themes and applies the saved one. Every page loads it.
- `theme.css` contains the hover, selection and focus styles shared by every page.
- `new_questions5.js` is not loaded by the current HTML pages and should not be
  used as an alternative assessment source.

All saved profiles and settings use `localStorage` in the browser. No application
data is sent to a server.

## Development

This is a static HTML/CSS/JavaScript project. Edit the relevant HTML and JS files
directly, then refresh the local server. Before changing question structure,
check `profile_storage.js` because saved profile format and question IDs are
shared across the quiz and editor.

JavaScript syntax can be checked with Node.js:

```sh
node --check questions.js
node --check historical_figures.js
node --check profile_storage.js
node --check shared_results.js
node --check theme.js
```
