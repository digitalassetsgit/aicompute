# AI Compute website (v3g)

Next.js 16, React 19, Tailwind 4, TypeScript. Dark purple theme with teal and lavender accents, taken from the logo. Investor homepage at `/` (v3 style, centred hero, Developer API console preview), Developer API catalog at `/developers/models` with 57 model pages.

## Run

```
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Environment variables (all optional, defaults shown)

| Variable | Default |
|---|---|
| NEXT_PUBLIC_SITE_URL | http://localhost:3000 |
| NEXT_PUBLIC_LOGIN_URL | http://18.218.145.177:5173/login |
| NEXT_PUBLIC_REGISTER_URL | http://18.218.145.177:5173/register |
| NEXT_PUBLIC_CALENDLY_URL | https://calendly.com/mike-digitalassetscapital/30min |

Put them in `.env.local` if you need to change them. Never commit `.env` files.

### Waitlist backend (PostgreSQL)

The Token waitlist form at `/token` saves to PostgreSQL through `POST /api/waitlist`. It needs `DATABASE_URL`. Without it the form shows a friendly "could not save" message and nothing breaks.

| Variable | Purpose |
|---|---|
| DATABASE_URL | Required for the waitlist. See `.env.example` for the shape |
| WAITLIST_ADMIN_TOKEN | Optional. Switches on `GET /api/waitlist/export` (CSV). Unset means the export returns 404 |
| WAITLIST_IP_SALT | Optional. Secret salt for the stored IP hash |

Create the table once with `DATABASE_URL=postgres://... npm run db:migrate`. Full notes, the schema and an export query are in `docs/WAITLIST-BACKEND.md`.

Limitation: the abuse protection is a hidden honeypot field plus an in-memory rate limit of 5 submissions per IP per 10 minutes. The counters live in one server process, reset on restart and are not shared between instances or serverless invocations, so treat them as a speed bump. Add a CDN, WAF or shared store for stronger protection.

## Notes

- Model list and reference prices: `src/lib/models.data.ts`, generated from a public model list snapshot on 1 Dec 2026. AI Compute rates are still to be confirmed.
- Provider logos: `public/brand/providers/`, see `docs/PROVIDER-LOGOS.md` for source and license.
- `src/components/hero/_unused/` holds the parked 3D hero experiment. It is not imported anywhere, so three.js is not shipped. The `three` dependency stays in package.json for now.

- Final logo files (A mark, lockups, favicon): `docs/brand-export/ai-compute-logo-final/`. Teal A mark and "AI" `#00E7D5`, dark teal fold `#03A2A0`, violet square `#B271FD`, "Compute" lavender `#B79EF2`, logo background `#221330`. The files used by the site live in `public/brand` and `src/app` (icon, favicon, apple icon).
