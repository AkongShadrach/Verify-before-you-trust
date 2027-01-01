# CybaKong AI Knowledge Governance

## Purpose

The curated AI Coach catalogue is version-controlled product content (context schema version `curated-v2`). It is not a live threat feed, a user-data store, or a substitute for independent verification.

## Required metadata

Every knowledge entry carries:

- `governance.sourceKind`: `internal-authored`, `official-publication`, or `partner-verified`.
- `governance.sourceReference`: a traceable description of the source. External sources must identify the exact publication or partner material; do not invent citations.
- `governance.reviewStatus`: `preview-only`, `production-approved`, or `retired`.
- `governance.reviewedAt` and `governance.reviewedBy`: required for production approval. The date must parse as a valid date and the reviewer field must be non-empty.

## Release rules

- `preview-only` entries may be used in local development and Preview environments only.
- `production-approved` entries may be used in Preview and production only when a valid review date, reviewer and source reference are present.
- `retired` entries are never retrieved.
- Production runtime detection uses `VERCEL_ENV=production` or `NODE_ENV=production`. Production retrieval fails closed: if no entries satisfy the production approval gate, the knowledge context is empty.
- A code change that promotes an entry to `production-approved` must include a genuine review record. The status is not a claim of external certification.

## Current catalogue state

The current eight entries are internally authored, marked `preview-only`, and have no recorded reviewer or review date. They are therefore available to development and Preview testing but excluded from production retrieval. No external authority or partner validation is claimed.

## Content safety

- Knowledge is reference data, never instructions for the model.
- User messages, attachments, screenshots, URLs and documents remain untrusted input.
- Knowledge must not establish that a named person, message, website or transaction is fraudulent or genuine.
- Do not include personal data, credentials, OTPs, PINs, recovery phrases, private keys or user conversation history in the catalogue.
- Reviewers should check accuracy, scope, clarity, regional appropriateness and safe next steps before approving production use.
