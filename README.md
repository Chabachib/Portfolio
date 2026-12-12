# Nouh’s portfolio

A single-page Next.js portfolio, exported as static files for GitHub Pages. The design is called Atlas:

- a world map with Morocco in red, and lines to the places I have worked
- black diagonal bands, the first one holding my portrait
- project panels that open on hover
- an experience timeline
- Josefin Sans for the name, wordmark and navigation, Poppins for everything else (both Google Fonts, loaded with next/font in `app/layout.tsx`)
- a contact form that sends through Web3Forms

## Run locally

```sh
npm install
npm run dev
```

Open the Local URL printed by Next.js. Changes appear as you save files.

## Make it your own

| Change | File |
| --- | --- |
| Name, links, hero text, map places, About text, tools, experience, education, publications, contact text | `lib/portfolio.ts` |
| Projects (title, description, image, links) | `lib/projects.ts` |
| Colours, type sizes, layout | `app/globals.css` (the `:root` block holds the palette) |
| Portrait | `public/assets/portrait/portrait.jpeg` |
| Resume | `public/docs/CV.pdf` |
| Page title and search/share metadata | `app/layout.tsx` |
| Browser icon and social preview | `app/icon.svg`, `app/opengraph-image.png` |

The palette is `#ECECEA` (page), `#111111` (text), `#000000` (bands) and one accent, `#B3261E`, used only for Morocco and the map lines.

## The map

`public/assets/map/world.svg` and `lib/world-map.ts` are generated from Natural Earth data (public domain) in `design/map/countries-50m.json`:

```sh
node scripts/build-world-map.mjs
```

To add a place, add its latitude and longitude to `PLACES` in the script, run it, then add the place to `places` in `lib/portfolio.ts`.

## Contact form

The form posts to [Web3Forms](https://web3forms.com), which forwards each message to your inbox, so the site can stay static.

1. Create a free access key at web3forms.com with the address that should receive messages.
2. For local testing, create `.env.local` with `NEXT_PUBLIC_WEB3FORMS_KEY=your-key` (see `.env.example`).
3. For the live site, add a repository variable named `WEB3FORMS_KEY` in GitHub: Settings, then Secrets and variables, then Actions, then Variables. The deploy workflow passes it to the build.

The key is meant to be public, since it only allows sending messages to you. Until a key is set, the form shows its "didn’t go through" message, and email links still work.

## Build and preview

```sh
npm run check
npm run build
npm run verify
npm run preview
```

The production preview serves `out/` at `http://127.0.0.1:4173`. The export verifier checks page headings, image alternative text, and local links and assets. The GitHub Pages workflow builds `out/` on a push to `main`. Update `profile.siteUrl` and `CNAME` together if you change the domain.

## Design files

The design references are in `design/directions/`. `D - Atlas.png` is the implemented direction, and the editable file is `portfolio-directions.figcraft`.
