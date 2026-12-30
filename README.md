# Beyond 2026

An evidence-linked, interactive archive of Aisan Tafeem Amair's 2026 developer journey. Created as a new individual project for the [DEV New Year Challenge](https://dev.to/challenges/new-year-2026-12-30).

## Phase 1 — Foundation

A responsive, searchable timeline of five selected public GitHub milestones, with direct commit links, project categories, chronological sorting, and expandable design takeaways. It intentionally uses a curated JSON snapshot rather than scraping or presenting a complete year's activity. No API keys, authentication, private repositories or live AI are required.

## Local development

Requires Node.js 22.13+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm test
npm run typecheck
npm run build
```

## Roadmap

- Phase 1: evidence-first data contract, responsive archive, search, tests.
- Phase 2: owner-reviewed timeline, project media and authentic personal reflections.
- Phase 3: Gemini grounded Q&A and retrospective using only approved archive records; citation and failure-state evaluation.
- Phase 4: deployment, accessibility and mobile checks, demo and DEV submission.

See [architecture and privacy notes](docs/ARCHITECTURE.md).

The archive project is newly developed for this challenge. Historical projects linked here are evidence about 2026, not reused challenge entries. AI-assisted development is permitted by the challenge rules; the author is responsible for reviewing and verifying the final individual submission.

MIT license; linked projects have their own terms.
