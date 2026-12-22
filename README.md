# GATI Labour Market Intelligence Tools

Landing page that links every GATI Foundation labour market intelligence tool.
Plain static site: no build step, no dependencies.

## Files

```
index.html               page markup (header, hero, tools, about, contact, footer)
assets/js/tools.js       the tool list: titles, links, descriptions (edit this one)
assets/js/hub.js         splash loader, menu, rendering from tools.js
assets/css/hub.css       styles (GATI teal #006B76 / #00383E and gold #E5A812)
assets/img/              GATI logo (colour and white) and favicon
vercel.json              Vercel settings and security headers
```

## Add or change a tool

Edit `assets/js/tools.js`. Each entry becomes a row in the Tools section, a step
in the pathway strip under the hero, and a link in the footer. The pathway strip
adds a column for each tool automatically.

Give each tool a `docs` link to its page on the documentation site
(https://gati-dashboard-docs.vercel.app, repo `GATI-Foundation/gati-dashboard-docs`).
It shows as a Documentation link under the tool's Open button. Versions of a tool
can carry their own `docs` link too.

The Labour Demand Dashboard links to the main dashboard, built on BA data, whose
home page lists countries. New countries are added in that dashboard, not here.
Its StepStone versions are listed under it as other versions.

## Tools still in development



## Cache busting

Files under `/assets` are cached for one hour. After changing a CSS or JS file,
raise the `?v=` number on its link in `index.html` so visitors get the new file.

## Deploy on Vercel

1. In Vercel, choose Add New, then Project, and import
   `GATI-Foundation/landing-page`.
2. Framework Preset: Other. Build command: leave empty. Output directory: leave empty.
3. Deploy. Every push to `main` redeploys automatically.
4. A custom domain (for example `tools.gatifoundation.org`) can be added under
   Project, Settings, Domains. Once the domain is set, change the `og:image`
   tag in `index.html` to the full URL of the image, because link previews on
   LinkedIn, WhatsApp and Slack need a full URL.
