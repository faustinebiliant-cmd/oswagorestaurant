# Oswago Restaurant - Handoff: what is built, what changed, what is open (for any AI or developer)

## Live
- https://oswago-restaurant-7d67d.web.app (Firebase Hosting). Git: github faustinebiliant-cmd/oswagorestaurant, branch main.
- **DOWN since 30 Dec 2026** (`firebase hosting:disable`, account biliantjulius@gmail.com). To bring it back see
  `HOW-TO-BRING-BACK.md`. The Google Business Profile is removed separately by the owner.

## Built 21 Dec 2026, waits for "push" (step 1: clean-up and quality rules)
- **Forms fixed:** the Contact form had two submit handlers, so it said "sent" even when sending failed; the Menu
  page crashed because it ran the EmailJS code without EmailJS. Now `js/forms.js` has one handler per form and runs
  only on the two form pages. Tanzanian mobile check, booking date not in the past, 1-100 guests, hidden spam box.
- **Old `script.js` (869 lines) removed;** replaced by `js/site.js` (menu button, photo slider) and `js/forms.js`.
  Unused code removed with it: fade-up animations, the "active link" code (the pages already mark it).
- **No emojis:** line icons in `images/icons.svg`.
- **Owner decisions:** phone only (personal Gmail and the email cards removed); social links removed until real
  accounts exist; the made-up numbers (+255 123 456 789, +255 987 654 321) replaced by +255 750 825 721.
- **Pictures:** resized to 62-209 KB (one was 1.2 MB), plain names; 2 unused photos deleted (one had another
  site's watermark). New tab icons (blue square with a white "O") and a share picture `images/og-image.jpg`.
- **Small files:** on-brand `404.html`; `robots.txt` and `sitemap.xml` cleaned (they had "CHANGE THIS!" notes);
  Google verification file renamed to its real name; `firebase.json` keeps `tests/` and `*.md` off the web.
- **Tests:** `tests/run-all.js`, 19 checks, all pass (also proven to fail when the rules are broken).
- **Deploy after push (owner, on the PC in this folder):** `firebase deploy --only hosting`

## Open (owner)
1. Lock the EmailJS public key to the website address in the EmailJS dashboard (Account > Security).
2. Real photos: several pictures are stock photos; three menu drinks share one cocktail photo.
3. The address "123 Kigamboni Beach Road" looks like a placeholder: confirm the real address.
4. Choose the ordering level (1 WhatsApp order button, 2 order form, 3 full online orders with payment).
5. Step 2 Kiswahili, step 3 ordering.
6. Whether to move the site from Firebase to the Oswagolink VPS (possible; static site, 7.5 MB).
