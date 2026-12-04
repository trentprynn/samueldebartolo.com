# samueldebartolo.com

Repository for Samuel DeBartolo's architecture portfolio

## Development

Use Node 24.16 or newer within Node 24, and npm 11. Install the locked dependencies with `npm ci`, then run `npm run dev`.

| Command                | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `npm run check`        | Type-check Astro components and TypeScript            |
| `npm run lint`         | Check source without modifying it                     |
| `npm run format`       | Format source and configuration                       |
| `npm run format:check` | Verify formatting without modifying files             |
| `npm run build`        | Build the static site, responsive images, and sitemap |
| `npm run preview`      | Serve the production build locally                    |

Direct dependencies use exact versions. Keep `@types/node` on the runtime's major version. TypeScript remains on 6.0.3, the newest version supported by both the Astro checker and typescript-eslint.

The inquiry footer submits to the live Formspree form by default. To test without notifying the studio, set `PUBLIC_INQUIRY_FORM_URL` to a test endpoint ending in `/f/<id>` before starting Astro.

## Analytics

The Google tag loads only on the production origin. Astro sends one `page_view` after each completed navigation; in the GA4 web stream, keep **Page changes based on browser history events** off under Enhanced measurement > Page views. Otherwise GA4 can count the same navigation twice.

Use DebugView after deploy to confirm one view per navigation. A confirmed inquiry sends `generate_lead` without any form values. Mark that event as a key event in GA4 to report inquiries separately from form attempts.

## Projects

Add one Markdown entry in `src/content/projects/` and keep its web-ready images in `src/assets/projects/<slug>/`. Use the existing entries as examples for image descriptions, captions, and confirmed credits. Keep the `slug` stable after launch so links continue to work when the project title changes. Gallery thumbnails use WebP; expanded images are downloadable as JPEGs for photos or PNGs for drawings.

New entries default to drafts. Open `/work/<slug>` on the dev server to review one. Set `draft: false` after approving the copy, credits, and images to include the page in the production build, Work index, and sitemap.

## Deployment

- Railway serves the static build with Caddy using the Dockerfile.
- The following commands can be used to locally build and run the Dockerfile that will be deployed
  - build image: `docker build . -t samueldebartolo.com`
  - create container: `docker run -d --name samueldebartolo.com -p 8080:80 samueldebartolo.com`
  - stop container: `docker stop samueldebartolo.com`
  - delete container: `docker rm samueldebartolo.com`
  - delete image: `docker rmi samueldebartolo.com`
