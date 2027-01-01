# General VBYT Learning Page 02 — Pressure Resistance Content Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source page:** `slow-down-under-pressure` in `lib/learning-curriculum.ts`  
**Academy destination:** Module 02 — Recognising Pressure and Manipulation  
**Scope:** Source objective, outcome, practice focus, verification focus/method, improvement focus, all six Academy lesson bodies, scenarios and knowledge checks.

## Source objective

The general page teaches that urgency, fear, authority and attractive rewards can push people into unsafe decisions. Learners should identify these tactics, create a pause, verify independently, and practise a specific pause rule. Its verification method recommends calling a person through a previously saved number or contacting an organisation through its official website or published details—not through the message carrying the request.

## Lesson-by-lesson comparison

| Academy lesson | Existing teaching contribution | Coverage judgement |
|---|---|---|
| `CT-A01-M02-L01` | Explains urgency and pressure, the PAUSE response, genuine versus fabricated deadlines and why OTP requests are unsafe. Scenarios include an urgent bank warning and a family emergency message. | Direct match to the pause-before-action objective and safe handling of urgent requests. |
| `CT-A01-M02-L02` | Explains artificial deadlines, the effect of countdowns, legitimate deadlines and verification before acting. Scenarios include a grant countdown and a supplier's last-minute bank-detail change. | Direct match to urgency recognition and independent deadline verification. |
| `CT-A01-M02-L03` | Covers fear, threats, fake police demands, blackmail and emotional manipulation. Scenarios include a supposed relative in danger and a threat to expose private messages. | Covers the source's fear dimension and adds practical response guidance for threats. |
| `CT-A01-M02-L04` | Covers authority and familiarity, compromised accounts, identity versus authorisation and independent institutional verification. Scenarios include a director's urgent WhatsApp instruction and fake bank support. | Covers authority-based pressure and the important distinction between a genuine account and an authorised request. |
| `CT-A01-M02-L05` | Covers reward manipulation across grants, jobs, scholarships, crypto airdrops and investment promises. Scenarios include a ₦300,000 youth grant and a guaranteed remote job offer. | Direct match to the source's attractive-reward dimension, with Nigerian and financial examples. |
| `CT-A01-M02-L06` | Integrates pressure signals into a complete STOP–VERIFY–DECIDE process and includes what to do after already acting. Scenario combines a grant offer and bank warning. | Integrates the source's four pressure categories into a repeatable decision process and extends it to incident response. |

## Scenario and assessment comparison

The six Academy lessons use local and recognisable contexts: a ₦120,000 family emergency request, grant activation fees and NIN requests, a supposed police payment demand, an executive's WhatsApp payment instruction, a ₦300,000 youth empowerment grant, and a crypto recovery-phrase request. Knowledge checks test the four source pressure categories, independent callback behaviour, refusing OTP disclosure, verifying deadlines, checking reward claims and responding after a learner has already shared a code.

The source page's two example scenario slugs (family emergency and scam-call recording) are not required to become separate Academy lessons: the existing Module 02 scenario set already teaches the same pressure-recognition and safe-response objectives through multiple situations. The exact scenario-slug reuse should still be verified against the simulation catalogue if those slugs are used as direct links.

## Adaptation requirements

1. Keep Module 02 as the native CybaKong destination for this source page.
2. Do not copy general VBYT `/learn`, `/simulations` or `/assessment` links into public CybaKong content without verifying the corresponding CybaKong routes.
3. Keep the independent-contact rule explicit: use a saved number or official organisation channel obtained separately, not a number or link supplied by the pressured message.
4. Do not teach learners to ignore all deadlines. The Academy correctly distinguishes a legitimate time-sensitive event from an unverified message that attempts to control the response.
5. Preserve the source slug `slow-down-under-pressure` in provenance/crosswalk records.

## Disposition

**Covered by existing lessons; no new lesson required.** Module 02 covers urgency, fear, authority/familiarity and rewards across all six lesson records, with scenarios and knowledge checks. This audit does not certify rendered UI links or direct simulation routing; those require separate route verification.

## Evidence inspected

- `lib/learning-curriculum.ts`: source record for `slow-down-under-pressure`, including outcome, lesson, practice focus, verification focus/method, improvement focus and scenario slugs.
- `lib/academy/lesson-content/pressure-manipulation.ts`: content records for `CT-A01-M02-L01` through `CT-A01-M02-L06`, including all lesson headings, scenario/callout titles and knowledge-check prompts.
- `lib/academy/index.ts`: Academy content lookup confirms Module 02 uses the `PRESSURE_MANIPULATION_LESSON_CONTENT` registry.
