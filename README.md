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

## License

MIT
