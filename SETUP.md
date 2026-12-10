# Casa Hilltop Breeze — setup & handover guide

The site is a Next.js static export. Content lives in `content/`, one JSON file per
entry in the admin (the apartments in `content/apartments/`); the family edits it
through Sveltia CMS at `/admin`, which commits to this repo. Every push to
`main` triggers the GitHub Actions workflow, which rebuilds and deploys to GitHub
Pages. Edits go live ~2 minutes after saving.

## One-time setup (you, ~1 hour)

### 1. Push to GitHub (5 min)

```
git remote add origin https://github.com/<OWNER>/hilltopbreeze.git
git push -u origin main
```

Consider creating the repo under a shared/family GitHub account rather than your
personal one — see "Ownership" below.

### 2. Enable GitHub Pages (2 min)

Repo → Settings → Pages → Source: **GitHub Actions**. The included
`.github/workflows/deploy.yml` does the rest. The first deploy runs on the next
push (or trigger it manually from the Actions tab).

### 3. Set up CMS login (~20 min)

Sveltia CMS signs editors in with GitHub through a tiny bridge, the
[sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) Cloudflare Worker,
registered on GitHub as a **GitHub App** (not an OAuth app: a GitHub App can only
touch the one repository it is installed on, and its sign-ins expire after 8 hours
and refresh themselves).

1. **Worker.** On the sveltia-cms-auth page, click **Deploy to Cloudflare
   Workers** (free Cloudflare account; it should be the family's, see
   "Ownership"). Note the Worker URL, `https://sveltia-cms-auth.<you>.workers.dev`.
2. **GitHub App.** Signed in as the repository owner (AnneGreteB), open the
   pre-filled "Register new GitHub App" link in the sveltia-cms-auth README. Set:
   - Name: e.g. `Casa Hilltop Breeze CMS` (must be unique on GitHub)
   - Redirect URI: `<Worker URL>/callback`
   - Expire user authorization tokens: **checked**
   - Webhook: inactive. Device flow: off.
   - Repository permissions: Contents **Read and write**, Metadata read-only,
     everything else **No access** (the link pre-fills Pull requests; this site
     does not use the editorial workflow, so set it back to No access).
   - Installable: **Only on this account**.

   Create it, copy the **Client ID**, then Credentials → **New secret** and copy
   that too. Then **Install App** → only select repositories → `Hilltop-Breeze`.
3. **Worker settings.** Cloudflare → the Worker → Settings → Runtime variables
   and secrets: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (tick **Secret**), and
   `ALLOWED_DOMAINS` = `casa-hilltopbreeze.com`. The secret lives only here, never
   in the repo or in chat.
4. Put the Worker URL in `base_url:` in `public/admin/config.yml`, commit, push.

Who can sign in: only GitHub accounts with **write access** to the repository
(Settings → Collaborators). Keep that list to the family and the developer, and
turn on two-factor authentication on every one of those accounts. Anyone else who
signs in gets nothing: GitHub refuses their saves.

### 4. Custom domain (10 min + DNS propagation)

The family's domain is currently at Namecheap. In the repo: Settings → Pages →
Custom domain → `casa-hilltopbreeze.com`, and tick **Enforce HTTPS** once
available. At Namecheap: point the apex `A` records at GitHub Pages
(185.199.108.153 / .109. / .110. / .111.) and add a `CNAME` for `www` pointing to
`<owner>.github.io`.

### 5. Give the family access (10 min)

Each editor needs a GitHub account (or share one family account). Add them as
repo **collaborators** with write access. Then they log in at
`https://casa-hilltopbreeze.com/admin` with that GitHub account.

## How the family edits (share this part with them)

1. Go to **casa-hilltopbreeze.com/admin** and sign in.
2. Under **Website**, pick the part of the site you want to change. The menu
   follows the website from top to bottom and uses the site's own headings: Top
   of the homepage, About us, The apartments, one entry per apartment, Booking,
   Good to know, Location, Explore, Get in touch & footer.
3. Change text or drag a new photo into an image field.
4. Click **Save**. The site updates itself — wait about two minutes, then refresh
   the live site to see the change.

They can't break the layout — the admin only exposes text, photos, and links.
Photos are automatically resized and compressed on upload.

## Booking calendar (MyTourist)

Each apartment has its own page (`/apartments/cactus`, `/apartments/ocean`,
`/apartments/flamingo`, built from `app/apartments/[slug]/page.tsx`) with its own
availability calendar. The calendars are the family's own MyTourist booking
engine, embedded with MyTourist's widget: a stylesheet and script from
`cdn.mytourist.cloud` plus an empty div carrying the calendar code
(`app/BookingCalendar.tsx`). Each apartment has its own calendar code, scoped in
MyTourist to that one apartment, so a guest can only book the apartment whose
page they are on. Availability is fetched live from MyTourist in the visitor's
browser, so nothing needs rebuilding when a booking comes in, and picking dates
hands the guest over to MyTourist's own checkout.

Bookings and prices are managed in the MyTourist account, not here. The only
values this repo holds are the three calendar codes and the calendar language,
in `content/developer.ts`. They are deliberately not in the admin: a wrong code
breaks booking without anything looking wrong. Change them only if MyTourist
issues new ones.

Links to an apartment page must be plain `<a>` tags, never `next/link`: the
MyTourist script only starts on a full page load.

The widget's colours are set from the site palette in `app/globals.css` under
"Booking calendar", using MyTourist's CSS variable names.

## Upgrading the CMS

`public/admin/index.html` loads Sveltia CMS from unpkg pinned to one version with
a checksum, because the script runs with the editor's GitHub sign-in. To upgrade,
change the version in the URL, then recompute the `integrity` value:

```
curl -sL https://unpkg.com/@sveltia/cms@<version>/dist/sveltia-cms.js \
  | openssl dgst -sha384 -binary | openssl base64 -A
```

and prefix it with `sha384-`. If the hash is wrong the admin shows a blank page.

## Fixing mistakes

Every save is a git commit. To undo anything, revert the commit:
`git revert <sha>` and push, or use GitHub's web UI (repo → commits → revert).

## Ownership (do this, future-you will be grateful)

- Keep the **domain** registered in the family's name and billing.
- Prefer a **family-owned GitHub account** as the repo owner, with you as
  collaborator — not the other way around.
- The Cloudflare account (auth Worker) should also be recoverable by them —
  store its credentials wherever the family keeps passwords.
