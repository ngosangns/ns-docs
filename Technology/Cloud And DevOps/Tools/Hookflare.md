---
area: technology
domain: devops
type: tool
title: Hookflare
description: "Hookflare (huongda-group/hookflare, MIT, 1.2.1) is an inbound webhook gateway on Cloudflare Workers that stores events, then delivers them with retries and replay."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - devops
  - webhooks
  - cloudflare
  - workers
  - typescript
  - self-hosted
resource: https://github.com/huongda-group/hookflare
---

# Hookflare

[Hookflare](https://github.com/huongda-group/hookflare) ([docs](https://huongda.com/opensource/hookflare)) sits between webhook providers (Stripe, GitHub, Shopify, your own services) and your backends. It authenticates, stores and then delivers events asynchronously, with a dashboard to inspect attempts and replay. Checked with the README, changelog, `docs/contract.md` and the GitHub API on 23 December 2026. Not deployed or run.

## When to use

- Your backend may be down or deploying when a provider sends events, and you already use Cloudflare.
- Delivery is at-least-once, so your backend must be idempotent (`X-Webhook-Event-ID` or `webhook-id`).

## How it is built

Workers with Hono, D1 as the source of truth, R2 for large payloads and backups, Queues, Durable Objects and Workflows. Outbound signatures use Standard Webhooks (HMAC-SHA256). Login, optional OIDC, API tokens, roles and audit history are built in.

## Before you deploy

- A Cloudflare deployment needs Workers Paid.
- Create the first admin right after deploying, before sharing the URL: setup needs no token and closes after the first admin.
- Keep `SECRETS_KEY` safe; the README says a restored database is unreadable without it.
- The committed `database_id` in `apps/gateway/wrangler.jsonc` is the maintainers' production database. Replace it.

## Maturity and license

- MIT. Created October 2026, release 1.2.1 (11 December 2026), 14 stars, one main contributor.
