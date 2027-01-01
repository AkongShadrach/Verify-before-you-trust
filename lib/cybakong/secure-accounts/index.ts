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
import { facebookTopics } from "./facebook";
import { instagramTopics } from "./instagram";
import { linkedinTopics } from "./linkedin";
import { tiktokTopics } from "./tiktok";
import { xTopics } from "./x";
import { appleTopics } from "./apple";
import { samsungTopics } from "./samsung";
import { trustWalletTopics } from "./trust-wallet";
import { phantomTopics } from "./phantom";
import { binanceWalletTopics } from "./binance-wallet";
import { bitgetWalletTopics } from "./bitget-wallet";
import { okxWalletTopics } from "./okx-wallet";
import { onePasswordTopics } from "./1password";
import { protonPassTopics } from "./proton-pass";
import { googleDriveTopics } from "./google-drive";
import { icloudTopics } from "./icloud";
import { onedriveTopics } from "./onedrive";
import { dropboxTopics } from "./dropbox";
import { carbonTopics } from "./carbon";
import { chipperCashTopics } from "./chipper-cash";
import { payoneerTopics } from "./payoneer";
import { paypalTopics } from "./paypal";
import { paystackTopics } from "./paystack";
import { remitlyTopics } from "./remitly";
import { raenestTopics } from "./raenest";
import { wiseTopics } from "./wise";
import { ussdTopics } from "./ussd";

export const secureAccountCategories: SecureAccountCategory[] = [
  { id: "financial", title: "Banking & financial", description: "Protect payment access, transfers, transaction records and the phone or SIM linked to your money.", services: [
    { id: "opay", name: "OPay", description: "Wallet, transfers, cards and merchant protection.", topics: opayTopics },
    { id: "kuda", name: "Kuda", description: "Sign-in, transaction PIN, Safety Mode and transfer safety.", topics: kudaTopics },
    { id: "palmpay", name: "PalmPay", description: "PIN, verification codes, transactions and device protection.", topics: palmpayTopics },
    { id: "moniepoint", name: "Moniepoint", description: "Account access, transaction controls and business banking safety.", topics: moniepointTopics },
    { id: "ussd", name: "USSD security", description: "Protect mobile banking codes, SIM access and transaction approvals.", topics: ussdTopics },
    { id: "paypal", name: "PayPal", description: "Login, payment authorization and account recovery.", topics: paypalTopics },
    { id: "wise", name: "Wise", description: "Sign-in, device access and transfer security.", topics: wiseTopics },
    { id: "payoneer", name: "Payoneer", description: "Account access, payment controls and recovery.", topics: payoneerTopics },
    { id: "paystack", name: "Paystack", description: "Dashboard access, team permissions and payment security.", topics: paystackTopics },
    { id: "remitly", name: "Remitly", description: "Account access, transfer checks and recovery.", topics: remitlyTopics },
    { id: "chipper-cash", name: "Chipper Cash", description: "Account access, transaction and device protection.", topics: chipperCashTopics },
    { id: "raenest", name: "Raenest", description: "Account access, transfers and recovery security.", topics: raenestTopics },
    { id: "carbon", name: "Carbon", description: "Account login, transaction and device security.", topics: carbonTopics },
  ] },
  { id: "email", title: "Email & identity", description: "Your email account can control password resets and access to many other services.", services: [
    { id: "google", name: "Google Account", description: "Sign-in, recovery, devices and connected services.", topics: googleTopics },
    { id: "outlook", name: "Outlook / Microsoft", description: "Two-step verification, recovery and sign-in activity.", topics: outlookTopics },
    { id: "yahoo", name: "Yahoo Mail", description: "Account access, recovery and security activity.", topics: yahooTopics },
    { id: "proton", name: "Proton Mail", description: "Account security, recovery and trusted devices.", topics: protonTopics },
  ] },
  { id: "social-media", title: "Social media", description: "Protect account access, identity, privacy and connected sessions.", services: [
    { id: "facebook", name: "Facebook", description: "Login security, recovery and active sessions.", topics: facebookTopics },
    { id: "instagram", name: "Instagram", description: "Two-factor authentication, sessions and privacy.", topics: instagramTopics },
    { id: "linkedin", name: "LinkedIn", description: "Professional identity, sign-in and account recovery.", topics: linkedinTopics },
    { id: "tiktok", name: "TikTok", description: "Login security, privacy, devices and recovery.", topics: tiktokTopics },
    { id: "x", name: "X", description: "Two-factor authentication, sessions, apps and recovery.", topics: xTopics },
  ] },
  { id: "phone-devices", title: "Phone & device accounts", description: "Protect the accounts that control access to your phones and connected devices.", services: [
    { id: "apple", name: "Apple Account", description: "Trusted devices, recovery and two-factor authentication.", topics: appleTopics },
    { id: "samsung", name: "Samsung Account", description: "Two-step verification, trusted devices and account recovery.", topics: samsungTopics },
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
  { id: "self-custody-wallets", title: "Crypto self-custody wallets", description: "Protect recovery phrases, wallet permissions and every transaction you sign.", services: [
    { id: "metamask", name: "MetaMask", description: "Secret Recovery Phrase, connected sites and transaction approval.", topics: metamaskTopics },
    { id: "trust-wallet", name: "Trust Wallet", description: "Recovery phrase, device security and transaction approval.", topics: trustWalletTopics },
    { id: "phantom", name: "Phantom", description: "Recovery, connected apps and transaction permissions.", topics: phantomTopics },
    { id: "binance-wallet", name: "Binance Wallet", description: "Wallet recovery, network and transaction protection.", topics: binanceWalletTopics },
    { id: "bitget-wallet", name: "Bitget Wallet", description: "Recovery phrase, approvals and connected dApps.", topics: bitgetWalletTopics },
    { id: "okx-wallet", name: "OKX Wallet", description: "Wallet backup, connected sites and transaction safety.", topics: okxWalletTopics },
  ] },
  { id: "password-managers", title: "Password managers", description: "Protect the vault that stores credentials for your other accounts.", services: [
    { id: "1password", name: "1Password", description: "Secret Key, account password and vault recovery.", topics: onePasswordTopics },
    { id: "bitwarden", name: "Bitwarden", description: "Master password, two-step login and vault recovery.", topics: bitwardenTopics },
    { id: "proton-pass", name: "Proton Pass", description: "Account protection, recovery and secure vault access.", topics: protonPassTopics },
  ] },
  { id: "cloud-storage", title: "Cloud storage", description: "Protect files, photos, backups and connected devices stored online.", services: [
    { id: "google-drive", name: "Google Drive", description: "Google account access, sharing and connected devices.", topics: googleDriveTopics },
    { id: "icloud", name: "iCloud", description: "Apple account access, trusted devices and data recovery.", topics: icloudTopics },
    { id: "onedrive", name: "OneDrive", description: "Microsoft account access, file sharing and recovery.", topics: onedriveTopics },
    { id: "dropbox", name: "Dropbox", description: "Account access, connected devices and shared links.", topics: dropboxTopics },
  ] },
];
