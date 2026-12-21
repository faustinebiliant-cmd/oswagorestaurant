# Oswago Restaurant - Start here: the owner's map of the restaurant website

## What this is
The website of Oswago Restaurant: Home, Menu, Reservation and Contact pages. People can send a message or ask to
book a table; both arrive as emails through EmailJS (free, 200 emails a month). There is no ordering yet.

## The folders and files
- The four pages: `index.html` (Home), `menu.html`, `reservation.html`, `contact.html`. `404.html` shows when a page does not exist.
- `style.css`: how everything looks (colours, sizes, phone layout).
- `js/site.js`: the phone menu button and the About Us photo slider.
- `js/forms.js`: checks the two forms and sends them.
- `images/`: the photos, the tab icons and `icons.svg` (the small line icons).
- `tests/run-all.js`: the automatic checks.
- `AGENTS.md` / `CLAUDE.md`: the rules for any AI or developer. `HANDOFF.md`: what is done and what is open.

## Check the site (on your PC, in this folder)
```
node tests/run-all.js
```
Good: about 19 lines start with `PASS` and the last line says `All checks passed`.
Bad: a line starts with `FAIL`, and the line under it says what is wrong; do not publish (`firebase deploy`), send a
screenshot to Claude. If it says `Cannot find module`, you are in the wrong folder: the line must end with `oswago-restaurant>`.

**Run it** after any change to the site and before every publish. It only reads the files; it changes nothing.

**What each check is for:**

| Check | Aim |
|---|---|
| every file starts with an "Oswago Restaurant - ..." title line | anyone can see what each file does |
| no emojis | the site uses its own clean icons |
| no personal email, no email links, no made-up phone numbers | your private Gmail never goes public; customers never call a fake number |
| images are 250 KB or smaller | pages open fast on phones and cheap data bundles |
| no unused leftovers (old script, animations, social links) | no dead code that slows or confuses |
| no console.log left in scripts | no developer notes left in visitors' browsers |
| style.css braces are balanced | one typing mistake cannot break the look of every page |
| site.webmanifest is valid and its icons exist | the icon shows when the site is saved to a phone's home screen |
| every link, picture and script points to a file that exists | no broken pictures or dead links |
| every page has a language, a title, one main heading, pictures with a description | Google and blind visitors' phones understand the pages |
| every page shows the real phone number | customers can always call |
| only the form pages load the email tool and the form script, in the right order | no errors on the other pages (the old Menu page bug) |
| form pages: phone required, hidden spam box, guests limited | bookings are real and contactable; spam robots are caught |
| phone check accepts Tanzanian mobiles / refuses wrong numbers | you can always call back the person who wrote |
| email check | replies reach the customer |
| booking date must not have passed | no bookings for yesterday |
| guests from 1 to 100 | no silly bookings like 999 people |
| the right message for each kind of box | the visitor knows exactly what to fix |

## Next update
Step 1 (clean-up and quality rules) is ready and waits for you to say "push". After the push, publish it from this folder:
```
firebase deploy --only hosting
```
Then open the site on your phone: try the menu button, the photo slider, and send one test message and one test booking.

## Things only you can do
1. EmailJS dashboard: allow only the website address to use the key (Account > Security).
2. Send real photos of your food and place (several are stock photos).
3. Confirm the real street address.
4. Choose how customers will order (WhatsApp button, order form, or full online ordering with payment).
