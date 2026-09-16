# Incident Submission Workflow

The public submission page is `/incidents/submit`.

## Review lifecycle

Submitted → Under Review → Needs More Information / Verified / Rejected / Private/Restricted → Published

A submission is never automatically inserted into `public.incidents`. Publication requires a reviewer to create or approve a separate incident record.

## Privacy

The public form explicitly tells reporters not to submit passwords, PINs, OTPs, recovery codes, full card numbers, account credentials, or private financial records. Evidence is described by type rather than uploaded through the public form.

## Database

`public.incident_submissions` stores the report and reviewer metadata. Anonymous/public users have INSERT only. Authenticated users have review access. The table is separate from `public.incidents` so unreviewed reports cannot appear in the Incident Library.
