# The Cheet Sheet

Do's and don'ts of interface design, shown as live, animated examples.

Each cheat sheet covers one area of product design with six rules. Every rule shows a tiny working interface twice: the wrong way (Don't) next to the right way (Do). The examples loop on their own, and you can click or press Enter on any of them to replay it.

## Sheets

| Sheet | What it covers |
| --- | --- |
| Spacing & layout | Proximity, spacing scales, grouping, alignment, padding, nested corners |
| Buttons | Hierarchy, target size, labels, loading, disabled states, destructive actions |
| Forms | One column, persistent labels, field width, inline errors, optional fields, show password |
| Color | One accent, color plus meaning, contrast, consistent meaning, tints, dark mode |
| Typography | Line length, line height, hierarchy, typeface count, all caps, alignment |
| Mobile & touch | Target spacing, thumb zone, input zoom, keyboards, hover, bottom sheets |
| Navigation | Current location, tab count, icon labels, breadcrumbs, desktop menus, search |
| Feedback & states | Empty states, errors, skeletons, success, undo, progress |
| Accessibility | Focus, alt text, link text, text resizing, reduced motion, captions |
| Motion | Duration, easing, purpose, origin, stagger, distance |
| UX writing | Plain words, front-loading, consistent terms, dialog buttons, blame-free errors, sentence case |
| Tables & charts | Number alignment, zero baselines, direct labels, pies vs bars, table lines, emphasis |
| Dialogs & overlays | Closing, interruptions, toast timing, tooltips, context, stacked dialogs |

## How it's built

Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: the page shell and the hero compare slider
- `css/style.css`: the page design and the small UI kit the examples are drawn with
- `js/sheets.js`: every sheet, rule and example, as data
- `js/app.js`: renders the sheets and runs the example timelines

Each example is a snippet of HTML plus a short timeline of steps (add a class, set text, type text, change a style). The timeline loops while the example is on screen and pauses when it scrolls away. With reduced motion turned on, each example shows its end state without animating.

To add a rule, add an object to a sheet's `rules` array in `js/sheets.js`.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

---

A design project by [Mackenzie Clark](https://mackenzieraeclark.github.io/).
