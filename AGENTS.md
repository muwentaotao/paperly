# AGENTS.md

Development rules for future Codex work on Paperly.

## Stage Discipline

- Only implement the current stage explicitly requested by the user.
- Do not jump ahead to later stages.
- Do not implement features that are not required in the current stage.
- If an error occurs, stop development, output the full error, and do not blindly continue fixing.

## Project Naming

- The project name must always be Paperly.
- Do not use Examora.
- Do not use HistoryForge as the product name.

## Tech Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Prisma
- Zod
- Cloudflare R2
- Vercel AI SDK / Gateway

## Difficulty Rules

- Do not create a `Difficulty` enum.
- `Question.difficulty` must be `Int?`.
- Business values are `1`, `2`, and `3` for simple, medium, and hard.

## Review And Approval Rules

- Do not automatically insert AI-parsed questions into the official question bank.
- No matter how high AI confidence is, AI output must never be automatically `APPROVED`.
- `APPROVED` can only be produced by a human review button/action.
- AI output `reviewStatus` may only be `AI_PARSED` or `PENDING_REVIEW`.
- Do not introduce old or extra statuses such as:
  - `AUTO_APPROVED`
  - `MANUAL_APPROVED`
  - `LOW_CONFIDENCE`
  - `NEEDS_EDIT`
- The official question bank must only display `APPROVED` questions.

Allowed `ReviewStatus` values are:

- `AI_PARSED`
- `PENDING_REVIEW`
- `APPROVED`
- `REJECTED`

## Storage Rules

- Do not store Word files in the database.
- Do not store image files in the database.
- Do not store table files in the database.
- Do not store base64 in the database.
- Do not store large files or large binary content in the database.
- Store files in Cloudflare R2.
- Store only metadata in the database, such as `r2Key`, `url`, `fileName`, `mimeType`, `sizeBytes`, and `placeholder`.

## Server-Only Rules

- Prisma, R2, AI SDK, database connection strings, and keys must only be used on the server.
- Client components must not directly access Prisma, R2, AI keys, or any secret.
- Server-side database, R2, and AI files should use `import "server-only"` at the top whenever practical.

## Required Completion Report

After each stage, report:

- Modified files
- Added files
- Deleted files
- Commands executed
- Whether the stage passed
- What was intentionally not done
- Suggested next step

