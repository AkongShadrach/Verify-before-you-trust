# VERIFY BEFORE YOU TRUST — MASTER BUILD v2

This release is the consolidated Master Build plus the next integration layer.

## Added in v2
- Learn route
- Passwordless Supabase sign-in route
- Security Hub shell
- Community Forum shell
- Optional forum database schema
- Consultation form invokes the existing consultation-notification Edge Function
- Existing Master Build visual system retained

## Important
The supplied Version 2 prototypes remain the functional source of truth for richer modules. This build is the integration shell; it deliberately avoids deleting or inventing existing backend structures.

## Environment
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

Never expose RESEND_API_KEY in frontend code.

## Stack
Vercel = app
Supabase = database/auth/functions
Resend = email
Cloudflare = DNS/security
Hostinger = registrar
Canva = brand/visual assets
Wix = optional marketing microsite

## Next
1. Import the richer Version 2 logic for assessment, simulations, scam analyzer and incident tracker.
2. Map exact Supabase columns from the existing project before migrations.
3. Add Security Hub metrics and private incident records.
4. Implement forum posting, moderation and reports with reviewed RLS.
5. Add admin/content management.
6. Production hardening, accessibility, mobile testing and deployment.
