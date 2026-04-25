# Plug-and-Play Editor — Landing Page

A static React + Vite + Tailwind landing page for the [`plug-and-play-editor`](https://www.npmjs.com/package/plug-and-play-editor) npm package. Includes a real, embedded `<PlayEditor>` instance in the live demo section.

![Plug-and-Play Editor landing page — desktop](./public/screenshots/desktop.png)

<sub>Live demo of a real `<PlayEditor>` instance, with the editor's HTML output streamed into a side panel in real time.</sub>

<details>
  <summary><strong>Mobile view</strong></summary>

  ![Plug-and-Play Editor landing page — mobile](./public/screenshots/mobile.png)
</details>

## Stack

- **Vite 7** + **React 19** + **TypeScript**
- **Tailwind CSS 3** (custom Material-3-inspired dark palette)
- **Vitest** + **@testing-library/react** (`happy-dom` env)
- **plug-and-play-editor** (the package the page is for)

## Scripts

```bash
npm install
npm run dev        # start Vite dev server   → http://localhost:5173
npm run build      # production bundle       → dist/
npm run preview    # serve dist/             → http://localhost:4173
npm test           # run vitest once
npm run test:watch # vitest in watch mode
```

## Performance / Quality

Production build (`dist/`) measured against Lighthouse (desktop, prod preview):

| Category        | Score |
|-----------------|------:|
| Performance     |  100  |
| Accessibility   |  100  |
| Best Practices  |  100  |
| SEO             |  100  |

Initial JS payload: **~67 KB gzipped** (lazy LiveDemo chunk loads on demand).
First Contentful Paint: **~0.5 s**, no layout shift, no blocking time.

## Project layout

```
src/
├── App.tsx                       # composes layout + ambient backdrop
├── main.tsx                      # React entry
├── index.css                     # Tailwind + theme tokens + editor overrides
├── components/
│   ├── TopNav.tsx                # sticky nav with scroll blur + GitHub link
│   ├── Hero.tsx                  # headline, install command, faux mockup
│   ├── Features.tsx              # 8-card bento grid (scroll-revealed)
│   ├── LiveDemo.tsx              # real <PlayEditor> + safe HTML output
│   ├── Footer.tsx                # 3-column footer
│   └── Icon.tsx                  # inline SVG icon set (no font dependency)
├── lib/
│   └── useReveal.ts              # IntersectionObserver scroll-reveal hook
└── __tests__/
    └── App.test.tsx              # smoke + a11y + lazy-load assertions
public/
├── robots.txt
└── sitemap.xml
```

## Deploying to GitHub Pages

The repo ships with `.github/workflows/deploy.yml` — an Actions workflow that
builds the site and publishes it to GitHub Pages on every push to `main`.

**One-time setup (in the GitHub UI):**

1. Push the project to GitHub.
2. Repo → **Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, choose **GitHub Actions**.
   *(Don't pick "Deploy from a branch" — the workflow uses the official
   `actions/deploy-pages@v4` artifact upload flow, not `gh-pages`.)*
4. Push a commit to `main` (or run the workflow manually via Actions →
   *Deploy to GitHub Pages* → *Run workflow*). The first run will:
   - install deps with `npm ci`
   - run the test suite
   - build with `BASE_PATH=/<repo-name>/` so all asset URLs are correctly prefixed
   - copy `dist/index.html` → `dist/404.html` so anchor refreshes don't 404
   - upload `dist/` as the Pages artifact and deploy

The deployed URL is shown at the bottom of the deploy job (typically
`https://<user>.github.io/<repo-name>/`).

**Local build with the same base path:**

```bash
BASE_PATH=/plug-editor-landing/ npm run build
npm run preview
# open http://localhost:4173/plug-editor-landing/
```

**Custom domain:** If you point a custom domain at the Pages site, drop
`BASE_PATH` (or set it to `/`) — the default base is `/`, so no other config
needs to change. Add a `public/CNAME` file containing the domain name and
re-deploy.

## License

MIT
