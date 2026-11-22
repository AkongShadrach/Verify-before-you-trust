# Pi Testnet: A2U and Platform Notifications

All implementation in this document is scoped to `feature/pi-network-testnet`. Do not merge it into `main` as part of the Testnet work.

## A2U integration self-test

Open `/pi/a2u-test` in Pi Browser while signed in to access the developer test page. It calls the route `POST /api/pi/a2u/test`, which is a deliberately restricted, one-time self-test:

- Testnet only (`PI_EXPECTED_NETWORK=Pi Testnet`).
- Fixed payout of `0.01 Pi`; callers cannot choose an amount, recipient, memo or metadata.
- The recipient is the currently authenticated Pi user, and the request is accepted only when that user's UID matches `PI_A2U_TEST_UID`.
- A unique database row prevents a second test payout for the same Pi UID.
- The backend checks `getIncompleteServerPayments()` before creating a payout.
- It records the payment identifier and transaction ID, submits the transaction, completes it, and only reports success after Pi confirms both transaction verification and developer completion.
- The app wallet seed and Pi API key remain server-side. No root-admin UI or payout controls are added.

Set these variables in the **Vercel Preview** environment for the Testnet deployment only:

- `PI_API_KEY`: the Testnet app's server API key.
- `PI_EXPECTED_NETWORK=Pi Testnet`.
- `PI_APP_WALLET_PRIVATE_SEED`: the private seed of the Testnet app wallet.
- `PI_A2U_TEST_UID`: the developer's Pi UID. The signed-in account must match it.
- Existing Supabase server variables: `SUPABASE_URL` (or `NEXT_PUBLIC_SUPABASE_URL`) and `SUPABASE_SECRET_KEY`.

Never put the wallet seed in browser code, a `NEXT_PUBLIC_*` variable, Git, or a chat message. Do not copy Testnet wallet secrets into Production.

Apply migration `20261122080000_cybakong_pi_a2u_testnet.sql` to the Testnet Supabase project before calling the route.

## Pi Platform Notification Center

The Pi Browser authentication request now asks for the `in_app_notifications` scope. It also requests `wallet_address` consent for the A2U flow. Users must grant the relevant scopes; Pi may still decline delivery if a user has disabled in-app notifications.

The existing CybaKong notification centre remains the app's own notification inbox. A separate server dispatcher forwards selected high-value events to Pi's in-app Notification Center through:

`GET /api/cron/pi-platform-notifications`

The dispatcher:

- Requires `Authorization: Bearer <CRON_SECRET>`.
- Sends only selected high-value event types; it does not replay old notification history.
- Validates each destination subroute as an app-local path.
- Enforces a local ceiling of 48 sent notifications per user in a rolling 24-hour window.
- Records sent, not-delivered, deferred and failed outcomes in the existing notification table.
- Uses `PI_API_KEY` on the server; the key is never exposed to the browser.

Apply migration `20261122081000_cybakong_pi_platform_notification_delivery.sql` to the Testnet Supabase project. The dispatcher must then be invoked by a scheduler using the existing `CRON_SECRET`. Do not add a high-frequency Vercel Cron schedule unless the deployment plan supports that cadence; the endpoint can also be invoked by an approved external scheduler.

## Required verification

1. Confirm the Vercel deployment is a Preview deployment from `feature/pi-network-testnet`.
2. Apply both SQL migrations to the Testnet Supabase project.
3. Set the Preview environment variables above and redeploy.
4. Sign out and sign in again in Pi Browser so the new scopes are requested.
5. Confirm the developer Pi UID matches `PI_A2U_TEST_UID`.
6. Call the A2U self-test once. Confirm the response says `completed: true`, `direction: app_to_user`, and `network: Pi Testnet`.
7. Invoke the notification dispatcher with the cron bearer secret and confirm its sent/not-delivered counts.
8. Verify the Pi transaction in the Testnet wallet and keep the returned payment ID and transaction ID for audit.

The code changes do not apply the SQL migrations, configure Vercel secrets, grant user consent, or execute a payout automatically.
