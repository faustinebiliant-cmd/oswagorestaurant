# Oswago Restaurant - Bring it back: how to put the website on the internet again (and take it down again)

## What was done (30 Dec 2026)
- The website **https://oswago-restaurant-7d67d.web.app** was taken off the internet with this command:
  `firebase hosting:disable --project oswago-restaurant-7d67d --site oswago-restaurant-7d67d --account YOUR-SECOND-GMAIL --force`
- Now both addresses (`oswago-restaurant-7d67d.web.app` and `.firebaseapp.com`) show **"Site Not Found"** (checked).
- **Nothing was deleted.** The Firebase project `oswago-restaurant-7d67d` belongs to the Google account
  **your second Google account** (not the usual one) and keeps every published version. This folder is the
  cleaned-up site (commit 75199a2, 21 Dec 2026).
- The restaurant's **Google Business Profile** (Darajani, 0750 825 721) is removed separately by you in Google
  (Business Profile settings > Remove Business Profile, and Maps > Suggest an edit > Close or remove).
  Bringing the website back does NOT bring the profile back.

## Two ways to bring it back
In the commands below, replace `YOUR-SECOND-GMAIL` with the address of your second Google account (the one that owns
this project). To see it, run `firebase.cmd login:list`. It is not written here because this repository is public.

**Way A** gives back exactly the site that was online. **Way B** publishes this folder (the same cleaned-up site).

### Way A: Rollback in the Firebase website
1. Open https://console.firebase.google.com and sign in with **your second Google account** (the one that is NOT your usual Gmail).
2. Click the project **Oswago-restaurant** (`oswago-restaurant-7d67d`).
3. In the left menu open **Hosting** (under "Build" if you do not see it).
4. Scroll to **Release history**. The newest line is the take-down (it says the site was disabled).
5. On the line just **below** it, click the three dots on the right, then **Roll back**, then confirm.

### Way B: publish this folder again
Open the VS Code terminal in this folder (the line must end with `oswago-restaurant>`; if not, type the first command).
In PowerShell write `firebase.cmd` instead of `firebase` (PowerShell blocks `firebase` itself).
```
cd C:\Users\Dell\Desktop\oswago-restaurant
```
```
node tests/run-all.js
```
Good: `All checks passed`. Then publish (this one command also turns the site back on):
```
firebase.cmd deploy --only hosting --project oswago-restaurant-7d67d --account YOUR-SECOND-GMAIL
```
Good: it ends with `Deploy complete!`. If it says the account is not logged in, first run `firebase.cmd login:add`
and choose your second Google account.

## Check: is it up or down?
```
curl.exe -s -o NUL -w "website %{http_code}`n" https://oswago-restaurant-7d67d.web.app/
```
`website 200` = on the internet. `website 404` = down (as it is now).

## Take it down again
```
firebase.cmd hosting:disable --project oswago-restaurant-7d67d --site oswago-restaurant-7d67d --account YOUR-SECOND-GMAIL
```
It asks "Are you sure?": type `y`. Then run the check: good is `website 404`.

## Delete it for ever (only if you are sure, cannot be undone)
Firebase website (with your second Google account) > project **Oswago-restaurant** > the gear icon > **Project settings** >
at the bottom **Delete project**. After 30 days everything is gone for good. This folder on your PC stays.

## Also remember
- All six old Firebase sites were taken down on 30 Dec 2026: oswago-hospital, oswago-restaurant, oswago-store,
  oswago-dynamic, oswagotech (in your usual Google account) and this one (in your second Google account).
  Each one's folder has a file like this.
