# Avatar HQ — Vercel Dashboard

Next.js + Tailwind dashboard for managing Sophie, Leah, Victoria.

## Deploy to Vercel (easiest)

1. Download / push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo → Deploy (defaults are fine).

Or from the command line (after `npm i -g vercel` and login):

```bash
cd avatar-hq-vercel
vercel
```

## Local preview

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Instant preview (no install)

Open `preview.html` in any browser. Same layout, data saves in localStorage.

## Pages
- Overview — avatar cards
- Avatars — edit phase, location, notes
- Sets — view / status
- Calendar — add planned posts
- Prompts — locked face & profile text

Edits in the Next.js app persist in the browser (localStorage).
