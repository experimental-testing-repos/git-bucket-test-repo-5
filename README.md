# Compass Task Runner

> **Experimental Testing Repository — Not for Production Use**
>
> - **Purpose:** Built strictly for testing open-source developer tools against realistic, messy live Git/GitHub data. Use at your own risk.
> - **100% Fictional:** All names, modules, data, and scenarios in this repository are fictional. Any resemblance to real persons, companies, or projects is purely coincidental.
> - **AI-Generated:** This repository (including its git history, code, and pull requests) was generated with AI assistance with intentionally varying levels of complexity and slop.
> - **Community Welcome:** Others are welcome to use this repository for testing or open issues/PRs suggesting improvements to the test cases.
> - **License:** Dual-licensed under **MIT OR Apache-2.0** at your option.

> **WARNING: SYNTHETIC testing / TEST FIXTURE — NOT FOR PRODUCTION USE**
>
> This repository is a synthetic, intentionally messy testing and test fixture created to test `git-bucket` / `gh-bucket` branch folding, conflict attribution, and bisection.
> It contains fictional code, dead files, merge/revert slop, stale PR bases, and intentional merge conflicts.
> **Do NOT use this repository for real production workloads.**
>
> Dual-licensed under **MIT OR Apache-2.0** (see `LICENSE`).

## Overview

Compass Task Runner is a fictional 5-package monorepo for orchestrating local and scheduled tasks.

## Packages

- `packages/core` — Core task graph and runtime configuration
- `packages/cli` — Command-line interface
- `packages/web` — Web dashboard
- `packages/scheduler` — Cron and queue scheduler
- `packages/docs` — Documentation

## Runtime Configuration

Default runtime behavior is controlled by `packages/core/config.json`:
- Max retries: 3
- Default timeout: 30000ms
- Schema version: 1
