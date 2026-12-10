# VBYT + Public CybaKong Unification Audit

Audit date: 2026-12-10
Audited branch: `feature/vbyt-platform-unification`
Audited head: `7200111e6bc5deae6d48e382a9900b159e86653c`

## Decision

The current preview is an integration workspace, not the completed VBYT + public CybaKong merger. Keep the VBYT public identity and its incident-response/verification services, and promote the public CybaKong learning and practice systems into the VBYT navigation and canonical routes. Keep the Pi host and Pi authentication/data flows isolated.

Do not merge to production or change the production domain routing until the route map, authentication boundaries, and regression tests below pass.

## Verified current state

| Area | Current implementation | Unification gap |
|---|---|---|
| Root homepage `/` | VBYT homepage and VBYT quick actions remain in `app/page.tsx`. | It has not yet been updated to introduce the expanded CybaKong learning/practice experience. |
| Root metadata/header | `app/layout.tsx` and `components/ui.tsx` retain VBYT branding and navigation on the main host. | Main navigation still points Learning to `/learn`, game zone to `/missions`, and does not make the CybaKong Academy/Assessment/Simulation Lab the canonical learning journey. |
| Public CybaKong landing | `/cybakong` has a dedicated landing page and sends authenticated users to `/cybakong/dashboard`. | Still a separate product entry rather than integrated into the main VBYT information architecture. |
| Public dashboard | `/cybakong/dashboard` redirects to `/pi/dashboard`. The Pi dashboard/layout/navigation contain hostname-aware public-account branches. | This is a shared implementation shortcut. Must be tested carefully so public host always uses email auth and public APIs, and Pi host always uses Pi auth and Pi APIs. Prefer a clearly separated public dashboard route/layout over relying on Pi-named wrappers for public users. |
| Academy | `/cybakong/academy` uses public CybaKong progress and the public Academy client. | Root `/learn` still renders the older VBYT curriculum. Decide and implement canonical redirects/aliases only after reviewing old content and preserving useful VBYT lessons. |
| Assessment | `/cybakong/assessment` uses `/api/cybakong/assessment`. | Root `/assessment` still contains the legacy VBYT assessment flow. |
| Simulations | `/cybakong/simulations` renders the shared simulation-centre component; the public API family exists under `/api/cybakong/simulations`. | Root `/simulations` still contains the older VBYT scenario implementation. Verify the shared component selects the correct public API on the main VBYT host, not only on a .vercel.app host. |
| Security Hub | Root `/security-hub` remains the older VBYT hub. CybaKong has a Security Clinic under `/cybakong/security-clinic`. | These serve different purposes. Do not blindly replace the VBYT hub: preserve VBYT account/incident/business utilities and integrate CybaKong learning/practice health as the learning and progress layer. |
| Adventure | Public API endpoints and a public episode screen exist under `/api/cybakong/adventure` and `/cybakong/adventure/[missionSlug]`. Existing mission routes remain under `/missions`; Pi adventure routes remain under `/pi/dashboard/adventure`. | Confirm a public episode-library/index route exists and links to the public API family. Confirm every public episode CTA resolves to `/cybakong/adventure/[missionSlug]`, never a Pi route. |
| Pi experience | `/pi`, `/pi/dashboard`, Pi APIs and Pi SDK/auth wrappers remain present. | Must remain isolated throughout promotion. |

## Recommended canonical information architecture

- `/`: VBYT homepage and brand.
- `/learn`: public CybaKong Academy, preserving useful legacy VBYT learning as a clearly labelled resource/library where appropriate.
- `/assessment`: public CybaKong assessment.
- `/simulations`: public CybaKong Simulation Lab.
- `/missions` or a dedicated Adventure entry: public CybaKong Adventure library and episode experience.
- `/security-hub`: VBYT Security Hub, enhanced with links/cards for CybaKong learning, assessment, simulation and progress. Keep Security Clinic distinct for personal/business guided assessments.
- Keep existing VBYT `/verify`, `/emergency`, `/business`, `/crypto`, `/assistant`, link/message tools, incident reporting and consultancy.
- Keep Pi host, Pi sign-in, Pi dashboard, Pi API routes and Pi data ownership unchanged.

## Required implementation phases

1. **Route and auth boundary:** add a dedicated public learner workspace/layout and public navigation. Avoid public learner routes depending on Pi-only auth gates or Pi-only labels. Preserve Pi routes as-is.
2. **Canonical route promotion:** move/compose public Academy, Assessment, Simulation Lab and Adventure into the VBYT route map. Preserve legacy content behind explicit resource routes or redirects after checking inbound links and saved-progress behavior.
3. **Security Hub integration:** retain VBYT emergency/verification/business capabilities; surface CybaKong learning and practice progress as connected sections rather than deleting the VBYT hub.
4. **Identity and progress:** ensure VBYT email/password auth and existing production Supabase user IDs remain canonical. Confirm public progress, lesson progress, assessment, simulations, adventure and XP all read/write to the public CybaKong data model. Do not cross-write Pi-owned records.
5. **Regression tests:** test unauthenticated and authenticated navigation on both `verifybeforeyoutrust.com` and `pi.verifybeforeyoutrust.com`; test sign-in/out, progress read/write, premium gates, lesson completion, assessment submission, simulation attempt completion, adventure start/resume/completion, and admin routes.
6. **Preview then production:** use a preview deployment for the unified branch; do not promote production or apply further DB migrations without a specific migration review and verification.

## Safety constraints

- Same existing Supabase production project, but no destructive schema/data operations.
- No automatic merge to `main`, no production promotion, and no change to domain aliases without explicit approval.
- Do not route public email accounts through Pi sign-in or Pi-only endpoints.
- Do not change Pi authentication, wallet, SDK, premium, or Pi-owned data behavior as part of public promotion.
- Preserve existing VBYT incident-response, verification, business and assistance services.

## First implementation priority

Implement a dedicated public learner shell and public navigation, then route the public learner workspace through the public session/progress endpoints. Before changing the root routes, verify the public dashboard and simulation-centre host detection on the intended VBYT production host. This removes the highest-risk ambiguity before replacing legacy VBYT destinations.
