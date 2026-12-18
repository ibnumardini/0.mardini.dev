# 0.mardini.dev

Personal website of Muhammad Fatkurozi (`ibnumardini`), rebuilt with Next.js App Router on Cloudflare Workers via `vinext`.

Live: https://0.mardini.dev (LLM index: https://0.mardini.dev/llms.txt)

## Stack

- **Framework:** Next.js App Router (`vinext`) + TypeScript
- **Styling:** Tailwind CSS v4 (borderless tonal surfaces, dark/light themes)
- **Content:** Local Markdown (`content/blog/*.md`) bundled at build time
- **Runtime & Hosting:** Cloudflare Workers (`cf` CLI)
- **Package Manager:** Bun

## Commands

```bash
bun install      # Install dependencies
bun run dev      # Start local dev server
bun run build    # Build production bundle
bun run start    # Preview production Worker locally
bun run deploy   # Deploy to Cloudflare Workers
```

## Agents & Documentation

Before making changes, read the agent instructions and project documentation:

- [`AGENTS.md`](./AGENTS.md) — entry point for coding agents
- [`docs/RULES.md`](./docs/RULES.md) — architecture, migration map, `antislop` guardrails, and ASD-STE100 comment rules
- [`docs/DESIGN.md`](./docs/DESIGN.md) — visual design reference (adapted, not cloned 1:1)
