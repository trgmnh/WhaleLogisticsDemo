# Whale Logistics website

Next.js 16 (App Router), TypeScript and plain CSS.

Planned stack, in order:
1. **Next.js** (this app): the site frontend. Built now.
2. **Sanity**: the content (pages, services, insights). Not connected yet.
3. **HubSpot**: forms (quote requests, briefing sign-ups) and the CRM. Not connected yet.

## Run it locally

You need Node 22.23+ or 24.22+ (npm comes with it).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things go

- `src/app/(frontend)`: site routes (home, about, services, technology, insights, contact, 404)
- `src/content/site.ts`: the copy, taken from the approved design. Becomes Sanity content later.
- `src/lib/cms.ts`: content access. Returns the built-in copy now. Sanity queries go here.
- `src/app/actions/forms.ts`: form handlers. `sendToCrm` is the single place that will call HubSpot.
- `src/components/`: `layout` (header, footer), `sections` (shared page sections), `home` (home-only), `forms`, `ui` (small pieces such as the slanted image frame).
- `public/`: brand logos and images.
- `sanity.config.ts`: the Studio config (served at `/studio`). `sanity.cli.ts`: the Sanity CLI config.
- `src/sanity/`: Sanity client, GROQ queries, image helper and the schemas (service, post, page).
- `src/app/api/revalidate`: Sanity webhook. `src/app/api/draft`: preview mode.
- Environment variables: copy `.env.example` to `.env.local`. HubSpot is still commented out.
