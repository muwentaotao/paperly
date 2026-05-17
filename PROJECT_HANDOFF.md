# Paperly Project Handoff

## Project Identity

- Project name: Paperly
- Product type: history question bank and intelligent paper assembly system
- v1.0 scope: self-use admin backend only
- v1.0 does not include multi-user permissions

## Core Workflow

Paperly's main workflow is:

1. Upload history exam `.docx`
2. Upload answer `.docx`
3. Extract Word text, images, and tables
4. Upload extracted assets to Cloudflare R2
5. Use AI to parse content into standard question JSON
6. Run system validation
7. Send parsed questions to human review
8. Approved questions enter the official question bank
9. Manually assemble papers from the official question bank
10. Export the paper Word document
11. Export the simple answer Word document

In short:

`upload .docx -> extract text/images/tables -> upload assets to R2 -> AI parses standard JSON -> system validation -> human review -> official question bank -> manual paper assembly -> export Word`

## v1.0 Required Features

v1.0 must include:

- Knowledge point management
- Upload exam papers
- Word extraction
- Cloudflare R2 upload
- AI parsing
- Human review
- Official question bank
- Manual paper assembly
- Export paper Word
- Export answer Word
- Historical paper list

## v1.0 Out Of Scope

v1.0 must not include:

- Automatic paper assembly
- Multi-user permissions
- Class or student system
- OCR
- PDF upload
- Excel question bank import
- Complex statistics

## File And Asset Storage Rules

The database must not store:

- Word file bodies
- Image file bodies
- Table file bodies
- Base64 content
- Other large binary content

All files must be uploaded to Cloudflare R2.

The database may only store metadata such as:

- `r2Key`
- `url`
- `fileName`
- `mimeType`
- `sizeBytes`
- `placeholder`

## AI And Review Rules

- AI is only responsible for structured parsing.
- AI must not decide whether a question enters the official question bank.
- Every question must pass human review before entering the official question bank.
- The official question bank must only display questions where `reviewStatus = APPROVED`.
- AI's initial parse must not output `APPROVED`.
- AI may only initially output `AI_PARSED` or `PENDING_REVIEW`.

## Difficulty Rules

- `difficulty` must not use an enum.
- `difficulty` must be `Int?`.
- Business values:
  - `1`: simple
  - `2`: medium
  - `3`: hard

## ReviewStatus Rules

`ReviewStatus` may only contain:

- `AI_PARSED`
- `PENDING_REVIEW`
- `APPROVED`
- `REJECTED`

AI's initial output may only use:

- `AI_PARSED`
- `PENDING_REVIEW`

