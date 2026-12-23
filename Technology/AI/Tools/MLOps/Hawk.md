---
area: technology
domain: ai
type: tool
title: Hawk
description: "Hawk (METR/hawk, MIT, v5.0.0) is METR's platform for running AI agent evaluations, including Inspect AI task sets, in sandboxes on your own AWS account."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - ai
  - evaluation
  - agents
  - inspect-ai
  - kubernetes
  - aws
resource: https://github.com/METR/hawk
---

# Hawk

[Hawk](https://github.com/METR/hawk) ([hawk.metr.org](https://hawk.metr.org)) runs AI agent evaluations. You describe an evaluation in YAML and submit it with the `hawk` CLI. It runs on Kubernetes with agent commands in sandboxes, sends model calls through an LLM proxy that holds the provider keys, stores logs in S3 and results in PostgreSQL, and shows them in a web viewer. Checked with the README and the GitHub API on 23 December 2026. Not installed or deployed.

## When to use

- A team runs many agent evaluations, needs sandbox isolation, shared results and access control.
- Supports Hawk tasks, [Inspect AI](https://inspect.aisi.org.uk) task sets, Inspect Scout transcript scans and human baselines.
- Too heavy for a few local evaluations.

## Deployment

- Join an existing deployment: `uv tool install "hawk[cli]"`, then `hawk login`.
- Self-host: needs an AWS account, a domain, Pulumi, Docker, Node.js and `uv`. It creates EKS, ECS Fargate, Aurora PostgreSQL, S3, an ALB and more. The README says several of these stay provisioned when idle, so expect standing cost.

## Maturity and license

- MIT. Created March 2026, release v5.0.0 (21 December 2026), 165 stars, several regular contributors, commits on 23 December 2026. Task runs are marked Experimental.
