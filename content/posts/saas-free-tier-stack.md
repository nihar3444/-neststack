---
title: "Shipping SaaS on a Budget: The $0/Month Cloud Stack in 2026"
description: "A practical guide to running a real SaaS product on free tiers — Postgres, hosting, auth, email, and monitoring — without the gotchas that bite you at scale."
pubDate: 2026-11-28
category: saas-dev
tags: ["saas", "cloud", "infrastructure", "cost"]
---

Every SaaS side project dies the same death: not from lack of users, but from the $87/month infrastructure bill that arrives before the first $1 of revenue. Here's a stack that runs a production SaaS at **$0/month** — with an honest note about when each free tier runs out.

## The stack

| Layer | Free-tier pick | Real limits |
| --- | --- | --- |
| Frontend + SSR | Cloudflare Pages / Workers | 100k requests/day |
| Database | Neon / Supabase (Postgres) | ~0.5 GB storage, autosleep |
| Auth | Clerk free tier / Auth.js (self-hosted) | 10k MAU / your own compute |
| Email | Resend | 3,000 emails/month |
| Background jobs | Cloudflare Queues / Upstash QStash | Modest daily limits |
| Monitoring | Sentry free tier / Better Stack | 5k errors/month |
| File storage | Cloudflare R2 | 10 GB, **zero egress fees** |

## The rules that keep it free

**1. Match your access pattern to the free tier's assumptions.** Serverless database free tiers like Neon autosleep after inactivity — fine for a side project's bursty traffic, painful for a latency-sensitive API. Know which you're building.

**2. Cache aggressively at the edge.** On Cloudflare, serving a cached page costs a fraction of an uncached one against your daily request quota. Even a 60-second cache on your hottest route can cut request volume by 30–50%.

**3. Keep R2 for blobs, not your database.** Storing user uploads in Postgres is the fastest way to blow a 0.5 GB limit. R2's zero egress fees make it the clear free-tier winner for files.

**4. Email is the first thing you'll pay for.** 3,000 emails/month sounds like a lot until transactional emails + a newsletter share one quota. Split them early: transactional on the free tier, newsletter on a separate provider from day one.

## The honest scaling cliff map

- **Cloudflare:** the paid plan becomes worth it around sustained traffic or when you need Durable Objects.
- **Neon/Supabase:** the moment autosleep affects users, or you pass ~0.5 GB, move to the ~$19–25 tier. This is usually the first paywall a real product hits.
- **Clerk:** 10k MAU is generous; B2B products with seat-based pricing often pay before hitting it — by then, the app is earning.

## Architecture sketch

```
[ Browser ]
     │
[ Cloudflare Pages — static assets + SSR functions ]
     │
     ├── Neon Postgres  (data, connection pooling via Hyperdrive)
     ├── R2              (uploads, zero egress)
     ├── Queues          (emails, webhooks, digest jobs)
     └── Resend          (transactional email)
```

The key property: every component is *replaced*, not *rewritten*, when you outgrow it. Postgres is Postgres whether it's free-tier Neon or a $50 managed instance. Email is a `send()` function. Your migration path stays cheap because the architecture doesn't marry any provider.

## Bottom line

A $0 stack is viable for your first thousand users — but plan the upgrade order now: database first (~$19), then email (~$10–20), then compute. Total worst case before real revenue: under $50/month, spent exactly where growth is demanding it.
