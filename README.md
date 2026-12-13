# Shafi SEO

A portfolio for Shafi, an independent SEO specialist in Manjeri, Malappuram, Kerala. Built with React, TypeScript, Vite and vanilla CSS. The site uses a locally bundled DM Sans font and a custom search illustration.

## Run locally

```sh
npm ci
npm run dev
```

Open the address Vite prints, including the `/shafi-seo/` base path.

## Check the production site

```sh
npm run lint
npm run build
npm run preview
```

For a phone on the same trusted Wi-Fi network, run `npm run preview -- --host <computer-LAN-IP>` after building. Use the Network URL shown in the terminal. Keep the computer and server running while testing. Stop the preview with Ctrl+C.

## Edit the portfolio

- [Profile and contact details](src/data/config.ts) include the public email address, availability and location. Set a verified international WhatsApp number to enable the WhatsApp option. The contact form opens a draft in the visitor’s email client. It does not store or send enquiries itself.
- [Services](src/data/services.ts) supply both the expandable descriptions and the enquiry dropdown. Edit [questions](src/data/faq.ts) separately.
- [Illustrative examples](src/data/examples.ts) show sample problems and suggested changes. [Client projects](src/data/projects.ts) are a separate collection. Existing demo projects are drafts. Replace them with verified work and obtain permission before publishing.
- [Default section order](src/context/CMSContextBase.ts) applies when Sanity has no published home page. Sanity settings, sections and published collections can override the local defaults. Check the preview after editing in Studio. See the [Studio setup](studio/README.md).
- A real profile photo configured in Sanity or in `profileImage` appears in About. The hero uses [the burgundy search illustration](public/images/search-growth-burgundy.webp).

## Before going live

Confirm the inbox, tools, availability, services, work examples and permissions with Shafi. Check the visible text against [the metadata and structured data](index.html), including the email in the fallback copy.

The current base path and canonical URLs target GitHub Pages. If the hosting URL changes, update [Vite](vite.config.ts), [the profile](src/data/config.ts), [the HTML](index.html), [sitemap](public/sitemap.xml) and [robots file](public/robots.txt) together. Rebuild and check the favicon, illustration and social preview image.

The existing [Pages workflow](.github/workflows/deploy.yml) is configured to run on a push to main or a manual trigger. A local preview does not publish the website.
