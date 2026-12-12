# CybaKong PWA and Google Play preparation

## Current release target

- Current preview: https://verify-before-you-trust-cybakong.vercel.app
- Source branch: `feature/CybaKong-public`
- Preparation branch: `prep/cybakong-pwa-android`
- Web framework: Next.js App Router
- Android approach: Trusted Web Activity (TWA), generated with Bubblewrap after the PWA origin is finalized.

## PWA implementation

- [x] Add a host-aware Next.js Web App Manifest.
- [x] Keep CybaKong metadata scoped to CybaKong/Pi hosts; the VBYT host receives its own VBYT manifest.
- [x] Use standalone display mode and the existing CybaKong shield asset.
- [ ] Confirm the deployed preview serves `/manifest.webmanifest` with the expected CybaKong values.
- [x] Inspect the existing CybaKong shield asset; it is a square 192x192 WebP.
- [x] Prepare a 512x512 PNG from the supplied 1024x1024 CybaKong artwork.
- [ ] Add the prepared 512x512 PNG to `public/cybakong-icon-512.png` on this branch and reference it from the manifest. The binary upload is still pending.
- [ ] Test installation on Android Chrome and check the installed app's launch and navigation behavior.
- [ ] Run Lighthouse/PWA checks on the deployed preview.
- [ ] Test login, password reset, lessons, simulations, assessments, Adventure, progress and payment return flows in standalone mode.

## Deliberately deferred

- No service worker is added yet. CybaKong relies on authenticated sessions and server-backed learning/progress data. A careless cache could expose stale or private content. Offline caching should only be added if a concrete offline requirement is defined and tested.
- No static export or production Capacitor remote-URL WebView is planned. The current Next.js server-rendered application should remain hosted.
- No Digital Asset Links file is added yet. It must contain the final Android application ID and the correct signing certificate fingerprint.
- No Android package ID, signing key, or TWA project is generated yet because the long-term owned HTTPS origin and package identity have not been confirmed.

## Android / Google Play work remaining

1. Choose a stable HTTPS domain controlled by Verify Before You Trust Ltd for the Play Store app. The current Vercel preview is for preparation and QA, not the final public app identity.
2. Confirm the Android application ID/package name before generating the TWA project. It must remain stable after publication.
3. Prepare verified 192px and 512px launcher icons, screenshots, feature graphic and store listing copy.
4. Initialize Bubblewrap from the final domain's deployed manifest and retain `twa-manifest.json` in version control.
5. Generate the Android App Bundle (AAB), test on physical Android devices and an internal/closed Play testing track.
6. After Play App Signing is configured, add the Play app-signing SHA-256 fingerprint to `/.well-known/assetlinks.json` on the final app domain and verify Digital Asset Links.
7. Complete Play Console declarations: privacy policy, Data safety, content rating, target audience, ads declaration, account access/reviewer instructions and account deletion requirements where applicable.
8. Promote only after the user has tested and approved the release candidate.

## Safety constraints for caching

Never cache authenticated HTML, Supabase/API responses, user profiles, assessment submissions/results, learning progress, payment status or other account-specific data in a shared service-worker cache. If offline support is later required, begin with versioned static assets only and test logout/account-switch behavior.
