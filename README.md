# 🥊 GLOVES — boxing that actually hits

BoxRec gives you a spreadsheet. We give you a reason to care.

A React proof-of-concept that treats fighters as **stories, not stat lines**:
a fight-poster roster that opens into full-bleed, dramatic profile pages —
a big face, the record, and most importantly **WHY YOU SHOULD CARE**.

## Run it

```bash
npm install
npm run dev      # http://localhost:5187
```

## Design philosophy — iterations, never overwrites

This project is also a **design lab**. The rule:

> **We keep everything the same. Anything new gets a NEW sidebar entry.**

When we want to try a different look or interaction, we do **not** edit the
existing design in place. We snapshot it as a new iteration and add it to the
sidebar. That way every version stays alive and side-by-side, and we can
literally watch the design evolve from Design 1 → Design 2 → Design N.

- **Data is shared and stable.** All iterations read the same fighters from
  `src/data.js`. We change the *presentation*, not the *content*.
- **Each design is self-contained and frozen.** It lives in its own folder
  with its own component and its own CSS, with class names prefixed (`d1-`,
  `d2-`, …) so iterations can never collide.
- **The sidebar is the time machine.** Pick any iteration to view it live.

### Project structure

```
src/
  App.jsx                 # shell: the iteration sidebar + live stage
  styles.css              # global reset + sidebar/shell styles only
  data.js                 # shared fighter data (the same across all designs)
  designs/
    registry.js           # the list of iterations (add new ones here)
    design1/
      Design1.jsx         # Design 1 component
      design1.css         # Design 1 styles (all `d1-` prefixed)
```

### How to add the next iteration (Design 2)

1. Copy `src/designs/design1/` → `src/designs/design2/`.
2. Rename the component (`Design1` → `Design2`) and re-prefix every CSS class
   from `d1-` to `d2-`.
3. Register it in `src/designs/registry.js` and set `current: true` on the
   newest one (it becomes the default selection).
4. **Leave Design 1 untouched.** That's the whole point.

## Status

Proof-of-concept. Fighter data is hand-written in `src/data.js`
(no live BoxRec scraping yet). Photos are best-effort from Wikimedia and fall
back to a stylized poster if they fail to load.

Built with Vite + React.
