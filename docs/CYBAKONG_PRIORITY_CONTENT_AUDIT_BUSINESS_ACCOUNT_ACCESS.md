# CybaKong Academy — Business Account, MFA, Recovery and Access Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six Knowledge Center business account/access articles compared with Academy modules 34–36.  
**Status:** Content-level crosswalk for this business account/access cluster; not a complete audit of all 38 business articles.

## Crosswalk

| Knowledge Center source | Existing Academy destination | Disposition | Finding |
|---|---|---|---|
| `business-account-security-explained` — Business Account Security | Module 34 `business-account-protection`, `CT-A09-M34-L01`–`L06`; supporting M35 | **Covered / map** | The source frames business accounts by impact and covers email, banking, cloud, payment, social, domain and administrator accounts. Academy M34 covers business account inventory, high-impact accounts, admin privileges, MFA, recovery and shared credentials. Keep role/permission governance in M35. |
| `business-administrator-accounts` — Administrator Accounts | Module 34, especially `CT-A09-M34-L02`; supporting M35 | **Covered / map** | Academy M34 L02 covers privileged accounts and admin controls; M35 covers least privilege, role assignment and review. Preserve separate admin identities for privileged work where practical and do not grant admin access by default. |
| `business-mfa-explained` — MFA for Business Accounts | Module 34, especially `CT-A09-M34-L03`; supporting M36 for onboarding | **Covered / map** | Academy M34 content includes MFA, passkeys, security keys, recovery and unexpected prompts. M36 L03 covers setting up MFA during onboarding. Do not create a second business MFA lesson. |
| `business-recovery-methods` — Business Account Recovery | Module 34, especially `CT-A09-M34-L04`; supporting M36 offboarding | **Covered / map** | Academy M34 includes recovery email, recovery phone, backup codes, recovery ownership and former-employee risks. M36 handles changes to access when roles or employment change. |
| `business-roles-and-permissions` — Business Roles & Permissions | Module 35 `business-access-management`, especially `CT-A09-M35-L01`; supporting L02–L06 | **Covered / map** | Academy M35 covers roles, permissions, least privilege, approvals, access reviews, device assignments and role changes. The source's job-first permission model aligns with the existing sequence. |
| `business-least-privilege-explained` — Least Privilege for Businesses | Module 35, especially `CT-A09-M35-L02`; supporting M34 and M36 | **Covered / map** | Academy M35 explicitly covers minimum necessary access, temporary access, shared accounts and access reviews. Keep least privilege as a distinct concept from authentication and account recovery. |

## Exact Academy destinations

### Module 34 — Business Account Protection

- `CT-A09-M34-L01` — Understanding Business Account Security
- `CT-A09-M34-L02` — Securing Business Administrator Accounts
- `CT-A09-M34-L03` — Understanding Business MFA
- `CT-A09-M34-L04` — Managing Business Recovery Methods
- `CT-A09-M34-L05` — Risks of Shared Business Accounts
- `CT-A09-M34-L06` — Creating and Maintaining Secure Business Accounts

### Module 35 — Business Access Management

- `CT-A09-M35-L01` — Understanding Business Roles and Permissions
- `CT-A09-M35-L02` — Understanding Principle of Least Privilege
- `CT-A09-M35-L03` — Conducting Business Access Reviews
- `CT-A09-M35-L04` — Managing Business Device Assignments
- `CT-A09-M35-L05` — Managing Access When Employee Roles Change
- `CT-A09-M35-L06` — Building an Effective Access Management Process

### Related Module 36 — Employee Onboarding and Offboarding

- `CT-A09-M36-L01`–`L06` covers secure onboarding, account creation, MFA setup, access/device assignment and removal of access when employment or responsibilities end.

## Coverage quality observations

The Academy already separates three different control areas:

1. **Account protection (M34):** account inventory, business email, administrator controls, MFA, recovery and shared credentials.
2. **Access governance (M35):** roles, least privilege, access reviews, device assignment and role changes.
3. **Lifecycle changes (M36):** onboarding, provisioning, MFA setup, role/device assignment, offboarding and access removal.

The source articles should be mapped to these distinct objectives rather than copied wholesale into a single business account lesson.

## Regional and operational checks

- Keep examples relevant to Nigerian SMEs and organisations, including schools, clinics, retailers, professional services and distributed teams.
- Do not assume every organisation has a dedicated IT/security team. Provide proportionate controls for small organisations, with compensating review where full separation of duties is impractical.
- Keep business recovery contacts, recovery email and phone numbers under organisational control; review them when staff leave or ownership changes.
- Use named accounts and role-based permissions where supported; avoid shared administrator credentials.
- Validate any legal, regulatory or provider-specific requirements before presenting them as mandatory.

## Conclusion

These six sources have clear existing destinations in Modules 34–36. No new business-account or MFA module is recommended. Reuse and targeted enrichment are the appropriate approach.
