# stephcoffey.ca — personal site

A personal site built with React + TypeScript (Vite) and React Router,
deployed as a static site. Routing happens in the browser; the build still
outputs plain files, which is all a static host serves.

## Structure

- `index.html` — the Vite entry page (title, meta, root div).
- `src/main.tsx` — mounts the app.
- `src/App.tsx` — the route table: `/` (home), `/about`, `/projects`, and a
  not-found page, all inside a shared Layout.
- `src/components/` — Layout, Sidebar (photo, basic info, language bars,
  nav), LanguageBars, Hero, StatsRow, SkillCards, Section, About,
  WorkSection, WorkItem, Footer.
- `src/pages/` — HomePage, AboutPage, ProjectsPage, NotFoundPage.
- `src/data/content.ts` — all the words and numbers live here: profile,
  sidebar info, language percentages, stats, hero, skill cards, work items,
  projects, links, nav. Edit this file to change content; components and
  pages re-render from it. The language percentages are a snapshot of
  Steph's public GitHub (own repos, Nov 26, 2026); public only, so they
  understate TypeScript versus her day job.
- `public/profile.jpg` — the sidebar photo.
- `src/styles.css` — styling. Dark layout in her palette: deep royal navy +
  antique gold, Palatino serif headings.

## Run it locally

```
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173). The dev server
handles the routes for you. Other scripts: `npm run build` (outputs to
`dist/`), `npm run preview` (serve the built output), `npm run typecheck`.

## Deploy (Render static site)

Static sites on Render are served from their CDN and do not spin down or sleep
(that only applies to free web services like the library app).

1. Put this folder in a GitHub repo. In Terminal, in this folder:

   ```
   git init
   git add .
   git commit -m "Personal site, first version"
   ```

   Then create an empty repo on github.com and follow its push instructions.

2. In Render: New → Static Site → connect the repo.
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Create the site. Every push to the repo redeploys automatically.

3. **Add the rewrite rule (required for the routes).** Because routing happens
   in the browser, a direct visit to stephcoffey.ca/projects asks Render for a
   file that does not exist. In the Render site: Settings → Redirects/Rewrites
   → add a rule:
   - Source: `/*`
   - Action: Rewrite
   - Destination: `/index.html`

   Real files (the built JS, CSS, favicon) are still served directly; only
   unknown paths fall through to the app, which then shows the right page.

4. Custom domain: in the Render site, Settings → Custom Domains → add
   `stephcoffey.ca` (and `www.stephcoffey.ca` if you want it). Render shows the
   DNS target for each.

5. In Porkbun (Domain → DNS records for stephcoffey.ca):
   - For the root domain, add an **ALIAS** record pointing to the target Render
     gives you.
   - For `www`, add a **CNAME** record pointing to the same target.
   - Delete any parked-page records Porkbun prefilled if they conflict.

6. Wait for DNS to propagate and Render to issue the HTTPS certificate
   (usually minutes). Done.

## Notes

- The LinkedIn link is commented out in `src/data/content.ts` (in the links
  list) until you add your profile URL.
- The library link points at library.stephcoffey.ca, which goes live once that
  custom domain is connected to the library app in Render.
