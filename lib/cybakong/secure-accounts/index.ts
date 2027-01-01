import type { SecureAccountCategory } from "./types";
import { opayTopics } from "./opay";
import { googleTopics } from "./google";
import { whatsappTopics } from "./whatsapp";
import { binanceTopics } from "./binance";
import { metamaskTopics } from "./metamask";
import { bitwardenTopics } from "./bitwarden";
import { kudaTopics } from "./kuda";
import { palmpayTopics } from "./palmpay";
import { moniepointTopics } from "./moniepoint";
import { outlookTopics } from "./outlook";
import { yahooTopics } from "./yahoo";
import { protonTopics } from "./proton";
import { telegramTopics } from "./telegram";
import { signalTopics } from "./signal";
import { coinbaseTopics } from "./coinbase";
import { okxTopics } from "./okx";
import { bitgetTopics } from "./bitget";
import { mexcTopics } from "./mexc";
import { gateTopics } from "./gate";
import { bybitTopics } from "./bybit";

export const secureAccountCategories: SecureAccountCategory[] = [
  { id: "financial", title: "Banking & financial", description: "Protect payment access, transfers, transaction records and the phone or SIM linked to your money.", services: [
    { id: "opay", name: "OPay", description: "Wallet, transfers, cards and merchant protection.", topics: opayTopics },
    { id: "kuda", name: "Kuda", description: "Sign-in, transaction PIN, Safety Mode and transfer safety.", topics: kudaTopics },
    { id: "palmpay", name: "PalmPay", description: "PIN, verification codes, transactions and device protection.", topics: palmpayTopics },
    { id: "moniepoint", name: "Moniepoint", description: "Account access, transaction controls and business banking safety.", topics: moniepointTopics },
  ] },
  { id: "email", title: "Email & identity", description: "Your email account can control password resets and access to many other services.", services: [
    { id: "google", name: "Google Account", description: "Sign-in, recovery, devices and connected services.", topics: googleTopics },
    { id: "outlook", name: "Outlook / Microsoft", description: "Two-step verification, recovery and sign-in activity.", topics: outlookTopics },
    { id: "yahoo", name: "Yahoo Mail", description: "Account access, recovery and security activity.", topics: yahooTopics },
    { id: "proton", name: "Proton Mail", description: "Account security, recovery and trusted devices.", topics: protonTopics },
  ] },
  { id: "messaging", title: "Messaging", description: "Protect private conversations, linked devices, identity and account recovery.", services: [
    { id: "whatsapp", name: "WhatsApp", description: "Two-step verification, privacy and linked devices.", topics: whatsappTopics },
    { id: "telegram", name: "Telegram", description: "Two-step verification, passcode, active sessions and chat privacy.", topics: telegramTopics },
    { id: "signal", name: "Signal", description: "Signal PIN, Registration Lock, screen privacy and linked devices.", topics: signalTopics },
  ] },
  { id: "crypto-exchanges", title: "Crypto exchanges", description: "Protect exchange access, withdrawals, API credentials and transactions.", services: [
    { id: "binance", name: "Binance", description: "Exchange login, authentication and withdrawal safety.", topics: binanceTopics },
    { id: "coinbase", name: "Coinbase", description: "Account access, authentication, devices and transaction protection.", topics: coinbaseTopics },
    { id: "okx", name: "OKX", description: "Account authentication, anti-phishing and withdrawal controls.", topics: okxTopics },
    { id: "bitget", name: "Bitget", description: "Login security, trusted devices and withdrawal protection.", topics: bitgetTopics },
    { id: "mexc", name: "MEXC", description: "Account authentication, anti-phishing and asset security.", topics: mexcTopics },
    { id: "gate", name: "Gate.io", description: "Account security, anti-phishing and withdrawal address controls.", topics: gateTopics },
    { id: "bybit", name: "Bybit", description: "Passkeys, transaction approval and withdrawal security.", topics: bybitTopics },
  ] },
  { id: "self-custody-wallets", title: "Crypto self-custody wallets", description: "Protect recovery phrases, wallet permissions and every transaction you sign.", services: [{ id: "metamask", name: "MetaMask", description: "Secret Recovery Phrase, connected sites and transaction approval.", topics: metamaskTopics }] },
  { id: "password-managers", title: "Password managers", description: "Protect the vault that stores credentials for your other accounts.", services: [{ id: "bitwarden", name: "Bitwarden", description: "Master password, two-step login and vault recovery.", topics: bitwardenTopics }] },
];
