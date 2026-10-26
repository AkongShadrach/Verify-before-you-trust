# Challenge topic mapping — batch 07

Status: **Applied to production and verified by returned updated slugs**  
Scope: 25 active challenges previously missing a topic. Only taxonomy fields were changed; each row update required the topic field to still be NULL.

| Challenge slug | Title | Assigned area | Topic slug |
|---|---|---|---|
| m07-chain-switch | The Chain Switch | Crypto & Digital Asset Security | network-verification |
| m07-claim-approval | The Claim Approval | Crypto & Digital Asset Security | token-contract-safety |
| m07-cloud | The Cloud Backup | Incident Response & Recovery | backups-data-recovery |
| m07-compromise | The Compromised Wallet | Crypto & Digital Asset Security | wallet-security |
| m07-explorer | The Explorer Check | Crypto & Digital Asset Security | transaction-verification |
| m07-fake-rpc | The Fake RPC | Crypto & Digital Asset Security | network-verification |
| m07-fake-support | The Fake Support Agent | Scam, Phishing & Social Engineering | fake-support |
| m07-family | The Family Request | Scam, Phishing & Social Engineering | social-engineering |
| m07-fee-pressure | The Fee Pressure | Crypto & Digital Asset Security | crypto-recovery-scams |
| m07-network-mismatch | The Network Mismatch | Crypto & Digital Asset Security | network-verification |
| m07-new-device | The New Wallet Device | Crypto & Digital Asset Security | wallet-security |
| m07-old-approval | The Old Approval | Crypto & Digital Asset Security | token-contract-safety |
| m07-permission-mismatch | The Permission Mismatch | Crypto & Digital Asset Security | token-contract-safety |
| m07-photo | The Recovery Photo | Crypto & Digital Asset Security | recovery-phrases-private-keys |
| m07-recovery-scam | The Recovery Scam | Crypto & Digital Asset Security | crypto-recovery-scams |
| m07-safe-backup | The Safe Backup | Crypto & Digital Asset Security | recovery-phrases-private-keys |
| m07-screenshot | The Screenshot Temptation | Crypto & Digital Asset Security | recovery-phrases-private-keys |
| m07-signature | The Signature Request | Crypto & Digital Asset Security | transaction-verification |
| m07-stuck | The Stuck Transaction | Crypto & Digital Asset Security | transaction-verification |
| m07-test-transfer | The Test Transfer | Crypto & Digital Asset Security | wallet-address-verification |
| m07-unlimited | The Unlimited Approval | Crypto & Digital Asset Security | token-contract-safety |
| m07-wallet-password | The Wallet Password | Crypto & Digital Asset Security | wallet-security |
| m08-alert-record | The Alert Record | Incident Response & Recovery | evidence-preservation |
| m08-clean-device | The Clean Device | Incident Response & Recovery | device-loss-compromise |
| m08-device-alert | The Device Alert | Incident Response & Recovery | device-loss-compromise |

## Verification
- SQL update returned all 25 expected challenge slugs.
- Fresh database count after update: **67 active challenges still missing a topic**.
- No application code was changed; no merge to `main` was performed.
