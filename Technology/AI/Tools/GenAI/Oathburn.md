---
area: technology
domain: ai
type: tool
title: Oathburn
description: "Oathburn (Oathbreaker-AI/oathburn, AGPL-3.0, Python) is a maintained fork of Heretic that removes refusals from open-weight LLMs automatically, without training. It can also reduce slop and sycophancy or shorten answers."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - ai
  - llm
  - python
  - abliteration
resource: https://github.com/Oathbreaker-AI/oathburn
---

# Oathburn

Oathburn makes abliterated models: it modifies a language model you run on your own hardware to remove refusals and censorship, with no training. Checked with the GitHub API and the README on 22 December 2026: Python, AGPL-3.0, 547 stars, default branch `master`, last push 22 December 2026. Site: https://oathbreaker.ai.

## What it does

- Oathburn is a fork of [Heretic](https://github.com/p-e-w/heretic) by Philipp Emanuel Weidmann. The README says Heretic was archived on 28 November 2026. Oathburn 2.2.0 is Heretic 2.1.0 plus fixes that were waiting in its pull request queue. It stays compatible with Heretic configuration files, plugins and reproducible models.
- It searches for the parameter change that removes the unwanted behavior while changing the model as little as possible.
- Config presets in the repository: default (suppress refusals), `config.noslop.toml`, `config.nohumor.toml`, `config.nosyco.toml`, `config.emotions.toml` and `config.terse.toml`. Scorer plugins add other targets.
- The README says it supports most dense models, many multimodal models, several mixture-of-experts architectures and many hybrid models. For new layouts, set `layer_module_targets` in the config.

## Use

```sh
pip install -U oathburn
oathburn Qwen/Qwen3-4B-Instruct-2507
```

## Notes

- AGPL-3.0 applies. Check the license terms before you offer a modified model or the tool as a network service.
- The README says you are responsible for what you do with a modified model.
- Oathbreaker, the maintainer, also sells a hosted OpenAI-compatible API of abliterated models. This note did not check that API or its prices.
- For other local model tooling, see [Local Runtime Tools](/Technology/AI/Tools/Runtime/Local Runtime Tools).
