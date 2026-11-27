# Whale Logistics website: working notes

## Working rules
- Work directly in this folder. Minh handles git: don't commit, push or open pull requests unless Minh asks.
- Use **npm** (`npm install`, `npm run dev`, `npm run lint`, `npm run build`).
- Load the frontend design skill (`frontend-design:frontend-design`) before any UI work.
- No payments. No PayPal, PayWay, payment links, checkout or payment fields anywhere in the site, the CMS or the code. Remove any that appear.

## Stack (in order)
1. **Next.js 16** (App Router), React 19, TypeScript, plain CSS (`src/app/(frontend)/styles.css`). Built now.
2. **Sanity** for content (pages, services, insights). Planned, not installed.
3. **HubSpot** for forms (quote requests, briefing sign-ups) and the CRM. Planned, not connected.

Not in this project: Payload CMS and any database. They were dropped; don't add them back without Minh's say-so.

## Sanity
- Project ID `0iqif936`, dataset `production` (set in `.env.local` and `sanity.cli.ts`).
- Studio is embedded at `/studio` (`sanity.config.ts`, `src/app/studio`).
- Pages read content only through `src/lib/cms.ts`. It falls back to `src/content/site.ts` when Sanity isn't set up.
- Form submissions go through `sendToCrm` in `src/lib/crm.ts`.

## Hosting and Studio
- Hosting: DigitalOcean App Platform (planned, not set up yet).
- Sanity Studio (the content editor): either hosted on sanity.studio, or embedded in this app at `/studio`. Decide when Sanity is set up; don't build it yet.

## Where things go
- `src/app/(frontend)`: site routes. `/`, `/about`, `/services`, `/services/[slug]`, `/technology`, `/insights`, `/insights/[slug]`, `/contact`, plus a 404.
- `src/content/site.ts`: the site's copy, taken from `whale-logistics.html`. Use its wording.
- `src/lib/cms.ts`: content access. Returns built-in content now. Sanity queries go here, keeping the function names and return shapes.
- `src/app/actions/forms.ts`: form handlers. `sendToCrm` is the single place that will call HubSpot.
- `src/components/`: `layout` (header, footer), `sections` (shared page sections), `home` (home-only), `forms`, `ui` (small reusable pieces such as `SlantFrame`).
- Keep page components free of direct Sanity or HubSpot calls, so either can be swapped without touching the pages.

## Design
- Design references are in `docs/design-references/` in the project folder. Read its README first.
- Style: navy and orange, a container theme, slanted image frames (`SlantFrame`).
- Each homepage section is 100vh, with generous spacing. Backgrounds alternate white, blue and grey.
- Open point: the newer references use a bold geometric sans like Poppins. The build uses Newsreader (serif) for headings. Confirm with Minh before changing the type.
- Generate any missing images that match the navy and orange container style, rather than leaving gaps.
