---
area: technology
domain: programming-languages
type: tool
title: Queue Prefork
description: "Queue Prefork (tevkert/queue-prefork, MIT) is a Composer package for Laravel that forks queue:work and Horizon workers from one template sharing compiled code, which the README says cuts worker memory by up to 80 %. Latest release v1.5.0 on 14/12/2026."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - php
  - laravel
  - queue
  - horizon
  - performance
resource: https://github.com/tevkert/queue-prefork
---

# Queue Prefork

[Queue Prefork](https://github.com/tevkert/queue-prefork) is the Composer package `tevkert/queue-prefork` for Laravel 11, 12 and 13. It makes `queue:work` and Horizon workers forks of a small template process, so the compiled app code lives once in shared opcache memory instead of in every worker. The README says no code change is needed: `composer require tevkert/queue-prefork`, then restart the workers.

Checked 2 January 2027 through the GitHub API and the repository's README, LICENSE and CHANGELOG: created 28/10/2026, last push 14/12/2026, latest release v1.5.0 (14/12/2026), 130 stars, 13 forks, 0 open issues, MIT license. Not verified: the package was not installed, the test suites and the Docker harness were not run, and the benchmark numbers are the author's.

## What it does (per README)

- The template loads no application code. It owns opcache's shared memory and forks workers on request.
- Each worker still boots the app itself. Only the compiled code is shared, so a fork inherits no booted state such as database or Redis connections or singletons.
- Plain `queue:work`: each process hands itself to a shared template before Laravel boots and stays as a `/bin/sh` stub with the same pid, so supervisord and systemd controls behave as in stock.
- Horizon: each supervisor gets a small fork server. The README says supervisors cost about 6 MB instead of 56 MB. Horizon's fork of the master is Linux-only; on macOS only supervisors and workers are forked.
- Any failed safety check runs the affected workers stock, and `queue-prefork:doctor` and `queue-prefork:status` report the reason.

## Requirements (per README)

- Linux for production. macOS works for local development. Windows always runs stock.
- PHP 8.2 or newer with `pcntl`, `posix` and opcache; PHP 8.3 or newer for Laravel 13.
- Workers started by a process manager. A worker or Horizon master running as PID 1 runs stock.
- For `queue:work` output in per-worker logs, FFI in the CLI. Without FFI, Linux workers write to one shared log file.
- For Horizon: Horizon 5.23 or newer in the 5.x line.

## Commands

| Command                | What it does                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `queue-prefork:doctor` | Reports how Horizon and `queue:work` would run on this host, and why. Exits 1 if a check fails.                     |
| `queue-prefork:status` | Shows the mode, the templates and each worker's mode, with memory per process. Exits 1 while any worker runs stock. |
| `queue-prefork:switch` | Turns prefork on or off at runtime, without a deploy.                                                               |
| `queue-prefork:retire` | Makes new `queue:work` workers start from a fresh template.                                                         |

## Numbers (author's benchmarks)

Docker stacks on a 2-CPU Linux VM, PHP 8.4, Laravel 13.38, Horizon 5.50.1, median PSS over one hour:

| Run                                   |    Stock |        Prefork |
| ------------------------------------- | -------: | -------------: |
| `queue:work`, 8 workers, typical jobs |   645 MB | 192 MB (−70 %) |
| `queue:work`, 8 workers, heavy jobs   | 1,025 MB | 524 MB (−49 %) |
| Horizon, typical jobs                 | 1,279 MB | 240 MB (−81 %) |
| Horizon, heavy jobs                   | 1,543 MB | 351 MB (−77 %) |

The README also reports a Laravel Cloud run by the author: on a Flex 2 GB instance, 27 stock Horizon workers against 198–210 with prefork, about 56 MB against 7–8 MB per worker. These numbers are the author's and were not reproduced here.

## Limits (per README)

- Kubernetes is untested.
- Entry scripts must read their arguments from `$_SERVER['argv']`, not `getopt()`. Laravel's `artisan` does.
- Shared-memory extensions (APCu with `apc.enable_cli`, Relay, sysvshm) are shared by the whole process tree.
- Do not run `horizon:purge` with supervisors inside the master (`QUEUE_PREFORK_HORIZON_INLINE=true`), since those workers are children of the template.
- On Laravel Cloud, Horizon must be started with `php -d grpc.enable_fork_support=1 artisan horizon`; without the flag it runs stock.
