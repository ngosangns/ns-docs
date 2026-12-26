---
area: technology
domain: testing
type: tool
title: TLA-ts
description: "TLA-ts (aidenybai/tla-ts, npm tla 0.0.25) transpiles TypeScript to TLA+ and model checks it with a TypeScript port of TLC, no JVM. Licence is MIT plus two added restrictions. Two months old."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - testing
  - formal-verification
  - tla-plus
  - typescript
  - model-checking
resource: https://github.com/aidenybai/tla-ts
---

# TLA-ts

[TLA-ts](https://github.com/aidenybai/tla-ts) ([website](https://tla-ts.com/)) model checks TypeScript and JavaScript with TLA+, and also runs plain `.tla` specs. Repository files and the GitHub API read on 2026-12-26. Nothing was installed or run.

|          |                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| Version  | `tla@0.0.25`, published 2026-12-24. Repository created 2026-10-26                                                  |
| Licence  | MIT text **with two added restrictions** (below). README and `package.json` say MIT; GitHub reports "Other"        |
| Language | TypeScript, plus a large set of TLA+ conformance files                                                             |
| Adoption | 1,584 stars, 53 forks, 139 open issues and pull requests. Almost all commits by one author. Last commit 2026-12-26 |
| Runtime  | Node.js. No minimum is declared; the docs and toolchain use Node 26                                                |

## Problem and approach

Unit tests try a few orders of events; races and broken invariants hide in the others. TLA+ finds them, but needs a second model in another language. TLA-ts builds that model from the code:

1. A top-level `let` is state, an exported function that changes it is an action, an exported boolean function is an invariant.
2. It writes a TLA+ module and config, using `JS.tla` (a JavaScript interpreter written in TLA+) when plain TLA+ values cannot hold the state.
3. Its own port of TLC and SANY searches the states and prints a TLC-style counterexample trace.
4. `tla tlapm` can also prove invariants for every integer, with a port of tlapm and provers installed separately (Z3, Zenon).

`[name].tla.ts` files hold separate models and contracts with `TLA.contract`.

## Use

```ts
// counter.ts
let count = 0
export const increment = () => {
  count += 1
}
export const small = () => count < 3
```

```sh
npx tla counter.ts          # reports that small is violated after three increments
npx tla Counter.tla         # reads Counter.cfg and takes TLC's options
npx tla tlapm counter.ts    # proof instead of a bounded search
npm install tla             # exports compile, check, prove
```

## Limits

- A check is bounded. A `number` parameter takes only -3 to 3 by default, so `setLevel(5)` can break an invariant and still pass. Put boundary values in the types as literals.
- State counts multiply with each widened type, and state that grows without a guard never finishes.
- Some exported functions are skipped (generators, `any` parameters, too many argument lists), and the run can still exit 0. Read the lines above the result.
- It only checks the invariants you write.

## Claims

- "1:1 reimplementation" of TLC is not literal: the project's compatibility page lists more than 300 deliberate deviations where it says the reference tools are wrong.
- "2x faster than TLC" comes from the author's benchmarks. The README table ranges from 1.1x to 2.4x, with TLC's time including JVM start-up. Not reproduced here.

## Licence

The root `LICENSE` forbids, without written permission, (1) using the software or derivatives as training or evaluation data or as input to an automated pipeline that trains or improves AI, and (2) selling it or offering it as a paid or hosted service. That makes it source-available rather than plain MIT. Running it on your own code is not restricted by those two clauses.

## Used by

[react-tla](React%20Tla.md) (another author) pins `tla-ts@0.0.22`, the same package under its other npm name. It uses it to generate some of its React models from TypeScript and to parse them, and checks them with everystate instead. Its comparison of the two checkers found matching verdicts on the profiles both finished, and six crashes in TLA-ts's default compiler on that older version. npm listed `tla` and `tla-ts` 0.0.26 as latest later on 2026-12-26; this note was read at 0.0.25.

## Fit

Useful for TypeScript web apps and Workers logic that has concurrency (queues, retries, idempotency, Durable Object state), as a model of that logic beside property tests. Nothing in the docs targets Cloudflare, and Rust code needs a hand-written `.tla` spec. The repository ships an agent skill in `skills/tla`.

Alternatives, not compared here: TLC itself, Apalache, Quint, and `fast-check` model-based tests for TypeScript.
