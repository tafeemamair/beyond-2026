# Architecture and acceptance criteria

## Data and provenance

`data/milestones.json` is the source of truth for the initial curated timeline. Each milestone includes a unique ID, 2026 date, category, project, title, concise summary, tags, design takeaway, and a public immutable GitHub commit URL. The five dates correspond to selected commit timestamps in UTC, not necessarily the date the overall project was first created. Summaries draw on the public repository README and commit descriptions. Takeaways are editorial interpretations, not owner quotations or experimentally established outcomes.

New records need source evidence and owner review. This is not a download of all GitHub activity. Expand coverage with owner-approved personal milestones and project links in Phase 2; if a non-GitHub source is approved, revise the schema and validation explicitly.

## Application

- Next.js App Router and React, TypeScript, CSS with responsive layout and reduced-motion support.
- Server checks the public milestone data before rendering the client timeline.
- Client-side filtering, search, sorting and expandable details.
- No analytics, third-party runtime embeds, database, credentials or remote AI requests in Phase 1.

## Later Google AI work

Implement a server-only Gemini API integration after the owner approves the archive corpus. Provide a retrieval step over curated records, pass a bounded context to Gemini, and return a structured answer with evidence IDs. Verify cited IDs in the server against the retrieved set. Reject unsupported answers or clearly state that the archive has no evidence. Treat archive text as data, not instructions. Do not send private documents, client information or secrets. Keep live generation clearly distinguished from cached or offline functionality; use quotas and input length limits, and make failures visible. Never claim the present prototype has live AI functionality.

## Acceptance checks

- Valid archive records; duplicate IDs, malformed dates, and non-allowlisted evidence rejected.
- Search, category filtering, sort direction, and empty-state reset work without external requests.
- Public evidence links identify the exact milestone commit.
- Mobile and keyboard navigation, legible layout and visible focus.
- Unit tests, TypeScript check and production build pass before release.

## Public release policy

Never commit API keys, environment files, raw conversation logs, private client information, personal contacts, financial data, or private photos. Document any media attribution and licensing. Keep draft changes in a review branch; merge only after owner review. No deployment or DEV post is published by Phase 1.
