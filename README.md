# Compass Task Runner

> **WARNING: SYNTHETIC DEMO / TEST FIXTURE — NOT FOR PRODUCTION USE**
>
> This repository is a synthetic, intentionally messy demo and test fixture created to test `git-bucket` / `gh-bucket` branch folding, conflict attribution, and bisection.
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
- Max retries: 2
- Default timeout: 60000ms (extended)
- Schema version: 1
