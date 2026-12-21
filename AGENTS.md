# Oswago Restaurant - Rules: what every AI assistant and developer must follow on this site

Read `HANDOFF.md` first (what is built, what is open). The owner's own guide is `START-HERE.md`.

## The site
A plain website: HTML pages, one `style.css`, two small scripts in `js/`. No build step, nothing to install.
The two forms (Contact, Reservation) send emails through EmailJS straight from the visitor's browser.
It is published on Firebase Hosting (project `oswago-restaurant-7d67d`); `firebase.json` keeps tests and guides off the web.

| File | What it does |
|------|--------------|
| `index.html`, `menu.html`, `contact.html`, `reservation.html` | the four pages |
| `404.html` | shown when an address does not exist |
| `style.css` | every style, phone sizes at the bottom |
| `js/site.js` | phone menu button and the About Us photo slider (every page) |
| `js/forms.js` | checks and sends the two forms (only on contact and reservation, after the EmailJS script) |
| `images/icons.svg` | the line icons (`<svg class="icon"><use href="images/icons.svg#pin"></use></svg>`) |
| `tests/run-all.js` | the checks: `node tests/run-all.js` must end with "All checks passed" |

## Rules
1. **No emojis** anywhere on the site. Icons come from `images/icons.svg`; add a new `<symbol>` there when one is missing.
2. **Every file starts with a banner** `Oswago Restaurant - <Area>: <what it does>` in the file's comment style.
3. **Phone only, no email shown.** The public number is +255 750 825 721. Never put a personal email, made-up numbers or `mailto:` links on the site.
4. **No social links** until the owner gives real accounts.
5. **No dead code.** When something is replaced, remove the old code and its CSS. Remove only what is proven unused, then run the tests.
6. **Pictures:** at most 250 KB each (resize to about 900 px wide), plain names (`menu-3.jpg`, never `menu-3.jpg.jpg`), and an `alt` that says what the photo really shows.
7. **Forms:** one submit handler per form (in `js/forms.js`), Tanzanian mobile numbers only (07/06 or 255), the hidden `website` box against spam robots, no `console.log`, messages in CSS classes not inline styles.
8. **EmailJS keys are public keys** by design. The field names in the forms (`name`, `email`, `phone`, `subject`, `message`, `datetime`, `people`, `request`) are used by the EmailJS email templates: do not rename them without changing the templates.
9. **Run `node tests/run-all.js` after every change**, and add a check when you add a new rule.
10. **Update `HANDOFF.md` and `START-HERE.md`** with every change. Changes stay uncommitted until the owner says "push".
11. Explain every change to the owner in plain English, before and after.
