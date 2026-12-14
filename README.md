# Neststack

Premium blog covering **home improvement**, **personal finance**, and **SaaS development** — built with [Astro](https://astro.build), deployed on [Cloudflare Pages](https://pages.cloudflare.com).

## Features

- 3 content pillars with dedicated category pages
- Light/dark mode with system preference detection (no flash of wrong theme)
- Blog index with client-side category filtering
- Reading progress bar, reading time, related posts
- SEO: canonical URLs, Open Graph/Twitter cards, sitemap, RSS feed
- Newsletter signup form (static, ready to wire to a Cloudflare Function or email provider)
- Security headers via `public/_headers`
- 100% static output — fast, cheap, scalable

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist
npm run preview
```

## Writing posts

Add a Markdown file to `content/posts/`:

```md
---
title: "Your Post Title"
description: "One-sentence summary used for SEO and cards."
pubDate: 2026-01-15
category: home-improvement   # or: finance | saas-dev
tags: ["optional", "tags"]
featured: false              # shows as editor's pick on the homepage
draft: false
---

Your content here.
```

## Deploying to Cloudflare Pages

1. Push this repository to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select this repository with:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to `main` redeploys automatically; PRs get preview URLs.

## Roadmap

- [ ] Interactive tool hub (renovation cost estimator, mortgage calculator, SaaS pricing calculator)
- [ ] AI-powered content search ("Ask the Blog") via Cloudflare Workers + Mistral API
- [ ] Newsletter backend (Cloudflare Function + email provider)
- [ ] PWA / offline support
- [ ] Paid premium tier

## License

© Neststack. All rights reserved.
