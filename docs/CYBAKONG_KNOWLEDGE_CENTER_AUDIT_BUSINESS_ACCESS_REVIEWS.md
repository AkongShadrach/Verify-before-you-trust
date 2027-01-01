# CybaKong Academy — Business Access Reviews Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source:** Read-only production `public.knowledge_articles` record for `business-access-reviews`.  
**Academy destination:** Module 35 — Business Access Management, primary lesson `CT-A09-M35-L03`.  
**Disposition:** **Covered — map only**. No runtime expansion or new lesson is justified.

## Source learning objective

The article teaches organisations to periodically confirm that people, accounts and applications still have appropriate access. It highlights role changes, completed projects, vendor changes, forgotten temporary permissions, high-impact systems, reviewer questions, permission reduction/removal, documentation and risk-based review frequency.

## Existing Academy coverage

Compared the published source body with the complete Module 35 lesson sequence in `lib/academy/lesson-content/business-access-management.ts`:

- **L01 — Understanding Business Roles and Permissions:** establishes roles, permissions, resource scope and why actual permissions must match job responsibilities.
- **L02 — Understanding Principle of Least Privilege:** supports reducing excessive access and limiting permissions to current need.
- **L03 — Conducting Business Access Reviews:** directly covers the source objective in substantially greater operational detail.
- **L04 — Managing Business Device Assignments:** covers device custody and the access routes associated with assigned devices.
- **L05 — Managing Access When Employee Roles Change:** handles mover events and the removal of obsolete permissions.
- **L06 — Building an Effective Access Management Process:** connects access requests, approvals, lifecycle changes, reviews, remediation and verification.

### Direct coverage in L03

The existing lesson already teaches:
- Defining review scope across applications, data stores, accounts, users, administrators, contractors, guests, service accounts, API identities and connected apps.
- Preparing from current account and permission records, including inherited/group access and account ownership.
- Assigning accountable business reviewers and system owners.
- Checking identity status, business purpose, continued need, inactivity and unexplained accounts.
- Reviewing effective permissions, privileged access, external identities and non-human accounts.
- Recording retain/reduce/remove/investigate decisions, reasons, approvers, dates and exceptions.
- Prioritising remediation, assigning owners and due dates, and escalating overdue actions.
- Implementing changes in the actual systems and checking sessions, tokens, direct grants and delegated permissions.
- Measuring review completion, overdue decisions, unnecessary access removed, orphaned identities and verified remediation.

The lesson's scenario involves a review that discovers former employees with active accounts, an expired contractor with administrator rights and an unowned service account. It tests remediation and verification rather than merely recording findings.

## Assessment and registry checks

- L03 contains four knowledge-check questions covering the purpose of access reviews, the identities in scope, revoking former-employee access and documenting remediation.
- The Module 35 registry contains six lesson records, including L03.
- `BUSINESS_ACCESS_MANAGEMENT_LESSON_CONTENT` is exported from the lesson-content module, imported by the Academy index and included in the central lesson resolver.
- The existing lesson ID and learner route remain unchanged.

## Regional and operational notes

The source's risk-based approach is appropriate for Nigerian SMEs and organisations without a dedicated security team. A proportionate review can begin with business email, financial systems, administrator access, customer records and domain management, then expand. Do not imply that all organisations require the same review interval; frequency should reflect system impact, privilege and business risk.

## Decision

**Covered — map only** to `CT-A09-M35-L03`, supported by M35 L01/L02/L05/L06. The Academy lesson already exceeds the short source article in practical depth while keeping one clear learning objective. Copying the source into the lesson would duplicate existing guidance. No code change, new lesson or production action is required.
