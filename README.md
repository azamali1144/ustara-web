# USTARA Barber Co. website and web portal

One free Firebase address, for example `https://<project-id>.web.app`:

| Address | What | Who |
| --- | --- | --- |
| `/` | Public website: prices, barbers, gallery, reviews, offer, location, hours, Book and WhatsApp buttons, English and Urdu | Everyone (and Google) |
| `/app/` | Web portal: the USTARA app built for the browser | Customers (book, join the line, rewards, receipts, profile) and the owner (dashboard, Insights, Team, Backoffice, My profile, Website profile) |

Barbers and the partner cannot use the web portal. They see "Please use the phone app" with the Android download link. The owner can still act for them from Backoffice.

Everything uses the same Firebase project, data and rules as the phone app (repository [ustara-app](https://github.com/azamali1144/ustara-app)), so a booking on the web shows in the app straight away. Website bookings and sign-ups are marked "website" in Insights and in the nightly report.

## What the owner edits (no code)

- **Owner > Me > Website profile** (app or web portal): about text in English and Urdu, address, directions, Google Maps link, phone, WhatsApp, Instagram, TikTok, Facebook, Google review link, offer banner, gallery photos. Until real photos are added the website shows USTARA artwork.
- **Owner > Me > My profile**: name, photo, email, nightly report on or off, "Send today's report now".
- **Backoffice**: brand name, tagline, logo and theme also change the website. Switches "Book from the website" and "Join the line from the website" hide those buttons.
- Prices, barbers, best reviews (4 and 5 stars with a comment, first name only) and the "waiting now" count come from the shop automatically.

## Folders

- `site/` the website: plain HTML, CSS and one small script. No build step, fast on cheap phones.
- `scripts/build.sh` puts the website and the web build of the app together in `public/`.
- `.github/workflows/deploy.yml` builds on every push and every night (to pick up app changes), and deploys `main` to Firebase Hosting.
- `firebase.json` hosting settings.

## Going live (one time, about 15 minutes)

Everything here is free: Firebase **Spark** plan (never Blaze) and the USTARA server on Netlify's free plan. Do steps 1 to 4 in ustara-app `docs/SETUP.md` first (Firebase project, Netlify server, SMS phone). Then:

1. Firebase console > Project settings > General > Your apps > **Add app > Web**. Name it "USTARA web". Copy the `appId` (looks like `1:123:web:abc`).
2. Firebase console > **Hosting** > Get started (just click through; the workflow does the deploy).
3. Firebase console > Authentication > Settings > Authorized domains: `<project-id>.web.app` is there already. Add your own domain later if you buy one.
4. Service account for deploys: Google Cloud console > IAM > Service accounts > Create, role **Firebase Hosting Admin**, then Keys > Add key > JSON.
5. In this repository: Settings > Secrets and variables > Actions > New repository secret:

   | Secret | Value |
   | --- | --- |
   | `FIREBASE_PROJECT_ID` | your project id |
   | `FIREBASE_API_KEY` | Web API key (Project settings > General) |
   | `FIREBASE_SENDER_ID` | Project number |
   | `FIREBASE_WEB_APP_ID` | the `appId` from step 1 |
   | `FIREBASE_SERVICE_ACCOUNT` | the whole JSON key file from step 4 |

   If the server's address is not `https://ustara-barber-api.netlify.app`, add it under the **Variables** tab as `API_URL`.

6. Actions tab > Build and deploy > **Run workflow**. A few minutes later the site is at `https://<project-id>.web.app` and the portal at `https://<project-id>.web.app/app/`.
7. Put that link in your Instagram bio, WhatsApp Business profile and Google Business Profile, and set `WEB_PORTAL_URL` in Netlify so the nightly email has an "Open the owner portal" button.

Without the secrets the workflow still builds (sample data) and keeps the result under the run's Artifacts, but does not deploy.

## Nightly report email

Sent by the server in ustara-app (`functions/src/web.ts`) at 11 pm Pakistan time: today, the last 7 days and this month, each compared with the period before. Setup is section 14 of ustara-app `docs/SETUP.md` (a free Gmail app password stored in Netlify).

## Own domain later

Firebase console > Hosting > Add custom domain (for example `ustara.pk`), then add the two DNS records it shows at your domain seller. Free SSL is included. Set the repository variable `SITE_URL` to the new address so the sitemap and share links use it.

## Try it on your computer

```
APP_DIR=../ustara-app scripts/build.sh     # or SKIP_APP=1 for the website only
cd public && python3 -m http.server 8080   # open http://localhost:8080
```
