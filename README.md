# Miravista Wellness Clinic — a front-end design study

A hand-coded (HTML/CSS/vanilla JS) recreation of the **layout system** of a luxury
wellness-clinic website, rebuilt measurement-for-measurement as a study in
editorial-serif web design.

**This is not the real clinic's website.** The brand ("Miravista Wellness Clinic"),
practitioner names, and every line of copy are fictional; all photography is replaced
with gradient placeholder blocks at the original aspect ratios. No original images,
text, or logos are included, and this project is not affiliated with, endorsed by, or
a substitute for any real business.

## What is faithful to the reference

- **Layout & measurements** (reference viewport 1280px): section heights, the
  three-photo welcome row (304×400 / 416×536 / 296×400, 64px gaps), the 50/50
  program split, the 402/878 journal split, 238px inset square, pill buttons at
  40–42px height with 300px radius, hairline rules and vertical column divider.
- **Palette**: cream `#FBF9F2`, ink `#2E2B27`, rose-taupe `#AD917F`, sand `#D5C4AF`.
- **Type scale**: ~88px hero serif at line-height 1.0, ~44.7px section headings at
  line-height 0.92 with −0.05em tracking, 13–14px caps navigation, 12.5px caps
  buttons, roman/italic mixing inside headlines.
- **Behavior**: full-viewport crossfade hero slideshow (4 slides, arrows, counter,
  5.5s auto-advance), 10-quote fade carousel with long-arrow controls,
  scroll-reveal sections, delayed newsletter modal, sticky white header,
  mobile burger menu.

## What is deliberately different

- **Fonts**: the reference uses licensed faces (Times Now, BW Vivant, Quiche Sans);
  this study substitutes Google Fonts — Cormorant, Marcellus, and Jost.
- **Images**: soft gradient SVG placeholders (`assets/`) in the site's tonal families.
- **Copy**: rewritten in the same voice and at similar line lengths, never verbatim.
- **Brand**: fictional wordmark and "MVC" monogram.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Structure

```
index.html      one-page home (7 sections + footer + modal)
css/styles.css  all layout tokens & measurements, annotated
js/main.js      slideshow, carousel, reveals, menu, modal
assets/         gradient placeholder SVGs (portrait/landscape/square × 7 tones)
```
