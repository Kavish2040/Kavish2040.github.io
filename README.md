# Kavish Soningra — Personal Site

Minimal personal portfolio built with Next.js 15, React 19, Tailwind CSS v4, and Motion.
UI modeled on [ibelick/nim](https://github.com/ibelick/nim).

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Editing content

All content lives in [`app/data.ts`](app/data.ts) — intro, projects, work history,
education, awards, programs, and social links. The page components read from it, so
adding an entry there is enough; no JSX changes needed.

Set the deployed domain in [`lib/constants.ts`](lib/constants.ts) (`WEBSITE_URL`) — it
feeds page metadata, Open Graph tags, and `robots.txt`.

## Structure

- `app/layout.tsx` — fonts, metadata, theme provider, page shell
- `app/header.tsx` — name, role, location
- `app/page.tsx` — all sections
- `app/footer.tsx` — light/dark/system theme switch
- `components/ui/*` — motion-primitives components (spotlight, magnetic, text effects)

## Deploy

Push to a Git host and import into Vercel — zero config. Or `npm run build && npm start`.
