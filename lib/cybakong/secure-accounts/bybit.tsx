import type { SecureAccountTopic } from "./types";

const sourceGuides = [
  {
    title: "Use a strong, unique Bybit password",
    summary:
      "Your Bybit password protects access to an account that may control valuable assets. Never reuse it on another important service.",
    steps: [
      <>
        Open <strong>Bybit</strong> through the official app or website.
      </>,
      <>
        Open <strong>Account → Security</strong>.
      </>,
      <>
        Find the option to manage your <strong>login password</strong>.
      </>,
      <>
        Create a strong password using a combination of
        <strong> uppercase and lowercase letters, numbers and symbols</strong>.
      </>,
      <>
        Make the password <strong>unique to Bybit</strong>.
      </>,
      <>
        Store it in a trusted <strong>password manager</strong>.
      </>,
    ],
    verify:
      "Confirm that your Bybit password is unique and is not reused for your email, banking or other important accounts.",
  },

  {
    title: "Enable Google Authenticator 2FA",
    summary:
      "Bybit strongly recommends binding Google Authenticator to your account as an additional layer of protection.",
    steps: [
      <>
        Open <strong>Account → Security</strong>.
      </>,
      <>
        Find <strong>Google Two-Factor Authentication</strong>.
      </>,
      <>
        Start the setup process and complete the requested email or SMS
        verification.
      </>,
      <>
        Open <strong>Google Authenticator</strong> on your phone.
      </>,
      <>
        Scan the QR code displayed by Bybit or enter the
        <strong> setup key</strong> manually.
      </>,
      <>
        Write down the <strong>Recovery Key Phrase</strong> and store it
        securely.
      </>,
      <>
        Enter the current <strong>6-digit authenticator code</strong>.
      </>,
    ],
    verify:
      "Return to Bybit Security and confirm that Google Authenticator is shown as enabled.",
  },

  {
    title: "Protect your account with a passkey",
    summary:
      "Passkeys provide another strong authentication method using a device's biometric verification, PIN or compatible security key.",
    steps: [
      <>
        Open <strong>Account → Security</strong>.
      </>,
      <>
        Find the <strong>Passkey</strong> section.
      </>,
      <>
        Select the option to <strong>Add a Passkey</strong>.
      </>,
      <>
        Follow the security prompt on your device.
      </>,
      <>
        Complete verification using your
        <strong> fingerprint, face recognition, device PIN or security key</strong>.
      </>,
      <>
        Give the passkey a recognizable name if Bybit provides that option.
      </>,
    ],
    verify:
      "Confirm that every passkey listed on Bybit belongs to a device or security key that you intentionally control.",
  },

  {
    title: "Review your passkeys",
    summary:
      "An unfamiliar passkey can represent an unauthorized access path to your account.",
    steps: [
      <>
        Open <strong>Account → Security → Passkeys</strong>.
      </>,
      <>
        Review every passkey associated with your account.
      </>,
      <>
        Identify the device associated with each passkey.
      </>,
      <>
        Remove any <strong>passkey you do not recognize</strong>.
      </>,
      <>
        If you discover an unauthorized passkey, change your password and
        review your other security settings.
      </>,
    ],
    verify:
      "Every passkey listed should correspond to a device or security key that you personally control.",
  },

  {
    title: "Enable Secure Transaction Approval",
    summary:
      "Bybit's Secure Transaction Approval can require transactions initiated from the website or another device to be approved on your designated primary phone.",
    steps: [
      <>
        Confirm that you have completed the required
        <strong> identity verification and authentication methods</strong>.
      </>,
      <>
        Open the <strong>Bybit mobile app</strong>.
      </>,
      <>
        Tap your profile icon and open <strong>Settings → Security</strong>.
      </>,
      <>
        Find <strong>Secure Transaction Approval</strong>.
      </>,
      <>
        Tap <strong>Activate Now</strong>.
      </>,
      <>
        Complete the required security verification.
      </>,
      <>
        Your phone will become the designated
        <strong> primary device</strong>.
      </>,
    ],
    verify:
      "Confirm that Secure Transaction Approval shows your intended phone as the primary device.",
  },

  {
    title: "Approve transactions only after checking the details",
    summary:
      "Secure Transaction Approval is only useful if you carefully inspect the request before approving it.",
    steps: [
      <>
        When a transaction is initiated from a website or secondary device,
        wait for the verification request on your primary phone.
      </>,
      <>
        Review the <strong>transaction details</strong>.
      </>,
      <>
        Check the <strong>Request ID</strong>.
      </>,
      <>
        Confirm that you personally initiated the transaction.
      </>,
      <>
        Tap <strong>Approve</strong> only when everything matches.
      </>,
      <>
        Tap <strong>Reject</strong> if you do not recognize the transaction.
      </>,
    ],
    verify:
      "Never approve a Secure Transaction Approval request simply because it appeared on your phone. Approve only transactions you independently recognize.",
  },

  {
    title: "Enable withdrawal address whitelist",
    summary:
      "Bybit's Withdrawal Address Whitelist allows you to verify and restrict withdrawals to approved wallet addresses.",
    steps: [
      <>
        Open <strong>Account → Security → Withdrawal Security</strong>.
      </>,
      <>
        Open the <strong>Withdrawal Address Book</strong>.
      </>,
      <>
        Add the wallet address you intend to use.
      </>,
      <>
        Enter the correct <strong>coin, blockchain and wallet address</strong>.
      </>,
      <>
        Complete the required <strong>email and 2FA verification</strong>.
      </>,
      <>
        Activate the <strong>Withdrawal Address Whitelist</strong>.
      </>,
      <>
        Review the saved addresses regularly.
      </>,
    ],
    verify:
      "Confirm that every whitelisted address belongs to a destination you independently verified and intentionally approved.",
  },

  {
    title: "Use address-book-only withdrawals",
    summary:
      "Bybit's Withdraw via Address Book function can prevent a user from entering a brand-new address during the withdrawal process.",
    steps: [
      <>
        Open the <strong>Withdrawal Security</strong> settings.
      </>,
      <>
        Find <strong>Withdraw via Address Book</strong>.
      </>,
      <>
        Enable the function.
      </>,
      <>
        Complete the required <strong>2FA verification</strong>.
      </>,
      <>
        From that point, withdrawals can be limited to addresses already
        registered in your withdrawal address book.
      </>,
    ],
    verify:
      "Confirm that a withdrawal attempt cannot simply use an unregistered new address.",
  },

  {
    title: "Enable the 24-hour new-address withdrawal lock",
    summary:
      "Bybit can impose a withdrawal ban on newly added wallet addresses for 24 hours, creating a delay that can help prevent immediate unauthorized withdrawals.",
    steps: [
      <>
        Open <strong>Account → Security → Withdrawal Security</strong>.
      </>,
      <>
        Find <strong>New Address Withdrawal Lock</strong>.
      </>,
      <>
        Enable the <strong>24-Hour Withdrawal Lock</strong>.
      </>,
      <>
        Complete the required <strong>2FA verification</strong>.
      </>,
      <>
        Understand that newly added addresses may not be immediately
        available for withdrawal.
      </>,
      <>
        Keep this protection enabled unless you have a specific reason to
        change it.
      </>,
    ],
    verify:
      "Confirm that the 24-hour new-address lock is enabled and understand that it intentionally delays withdrawals to newly added addresses.",
  },

  {
    title: "Set sensible withdrawal limits",
    summary:
      "Bybit allows users to configure crypto daily and monthly withdrawal limits. A sensible limit can reduce the impact of an unauthorized account takeover.",
    steps: [
      <>
        Open your <strong>Withdrawal Security</strong> settings.
      </>,
      <>
        Find <strong>Crypto Withdrawal Limits</strong>.
      </>,
      <>
        Consider how much you realistically need to withdraw in a normal day
        or month.
      </>,
      <>
        Set a limit that provides useful protection without preventing your
        legitimate activity.
      </>,
      <>
        Complete the required <strong>security verification</strong>.
      </>,
      <>
        Review the limits periodically as your usage changes.
      </>,
    ],
    verify:
      "Confirm that your withdrawal limits are appropriate for your normal activity and have been successfully applied.",
  },

  {
    title: "Verify every withdrawal",
    summary:
      "A crypto withdrawal can be irreversible. Always verify the destination, asset, network, amount and any required memo or tag.",
    steps: [
      <>
        Confirm the <strong>recipient address</strong> from a trusted source.
      </>,
      <>
        Verify the <strong>asset</strong> you are sending.
      </>,
      <>
        Verify the <strong>blockchain/network</strong>.
      </>,
      <>
        Confirm that the receiving wallet or exchange supports that exact
        network.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Check whether the destination requires a
        <strong> memo or tag</strong>.
      </>,
      <>
        Review every security prompt before confirming.
      </>,
      <>
        For a high-value transfer, consider a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before confirming, independently verify the recipient, asset, network, amount and any required memo or tag.",
  },

  {
    title: "Understand the 24-hour security restriction",
    summary:
      "Bybit currently applies a 24-hour withdrawal restriction after several sensitive account-security changes.",
    steps: [
      <>
        Know that changing or resetting your
        <strong> account password</strong> can trigger a 24-hour restriction.
      </>,
      <>
        Changing your <strong>registered mobile number</strong> can also
        trigger the restriction.
      </>,
      <>
        Changing or disabling your <strong>email address</strong> can trigger
        the restriction.
      </>,
      <>
        Activating or disabling the
        <strong> New Address Withdrawal Lock</strong> can trigger it.
      </>,
      <>
        Disabling or resetting <strong>Google Authenticator</strong> can
        trigger it.
      </>,
      <>
        Changing or disabling your <strong>Fund Password</strong> can trigger
        it.
      </>,
      <>
        Removing your <strong>Passkeys</strong> can trigger it.
      </>,
    ],
    verify:
      "If a 24-hour restriction appears after a security change you intentionally made, do not repeatedly change settings. Wait for the restriction to expire.",
  },

  {
    title: "Protect your email and phone",
    summary:
      "The email address and phone number connected to Bybit form part of your account-security chain.",
    steps: [
      <>
        Confirm that the <strong>email address</strong> linked to Bybit is
        still yours.
      </>,
      <>
        Protect that email account with a <strong>unique password and MFA</strong>.
      </>,
      <>
        Confirm that your linked <strong>phone number</strong> is current.
      </>,
      <>
        Review the email account's active sessions and recovery methods.
      </>,
      <>
        Never give a Bybit verification code to another person.
      </>,
      <>
        Treat unexpected password-reset or verification messages as possible
        warning signs.
      </>,
    ],
    verify:
      "Confirm that the email and phone channels connected to Bybit are secure and under your control.",
  },

  {
    title: "Protect yourself from phishing and fake support",
    summary:
      "Fake exchange websites, support agents and urgent security messages can be used to steal credentials or manipulate withdrawals.",
    steps: [
      <>
        Access Bybit through the <strong>official website or app</strong>.
      </>,
      <>
        Do not trust a Bybit link simply because it arrived through
        <strong> email, SMS, Telegram, WhatsApp, Discord or social media</strong>.
      </>,
      <>
        Check the <strong>browser address bar</strong> before signing in.
      </>,
      <>
        Never give your <strong>password, 2FA code, passkey approval or
        private key</strong> to someone claiming to be Bybit Support.
      </>,
      <>
        Never transfer funds to a supposed
        <strong> secure, recovery or risk-control wallet</strong>.
      </>,
      <>
        If someone pressures you to act immediately, stop and independently
        open Bybit yourself.
      </>,
    ],
    verify:
      "Confirm the Bybit channel independently before entering credentials or approving a transaction.",
  },

  {
    title: "Protect the device you use for Bybit",
    summary:
      "Strong exchange settings cannot fully protect an account if the device used to access it is compromised.",
    steps: [
      <>
        Keep your phone or computer's <strong>operating system updated</strong>.
      </>,
      <>
        Install Bybit only from an <strong>official source</strong>.
      </>,
      <>
        Use a strong <strong>screen lock</strong>.
      </>,
      <>
        Remove suspicious applications and browser extensions.
      </>,
      <>
        Be cautious with software requesting unnecessary
        <strong> accessibility or device-control permissions</strong>.
      </>,
      <>
        Avoid sensitive account recovery actions on a device you suspect may
        be compromised.
      </>,
    ],
    verify:
      "Confirm that the device used for Bybit is updated, locked and free from suspicious software.",
  },

  {
    title: "Secure the account after suspicious activity",
    summary:
      "An unfamiliar login, passkey, transaction approval, withdrawal address or security change should be treated as a possible compromise.",
    steps: [
      <>
        Stop unnecessary trading and withdrawals.
      </>,
      <>
        Move to a <strong>trusted device</strong> if possible.
      </>,
      <>
        Change your <strong>Bybit password</strong>.
      </>,
      <>
        Review your <strong>Google Authenticator</strong> settings.
      </>,
      <>
        Review and remove unfamiliar <strong>passkeys</strong>.
      </>,
      <>
        Review your <strong>Secure Transaction Approval</strong> primary
        device and approval history.
      </>,
      <>
        Review your <strong>withdrawal address book</strong>.
      </>,
      <>
        Review your <strong>withdrawal limits</strong>.
      </>,
      <>
        Preserve suspicious transaction hashes, addresses and other evidence.
      </>,
      <>
        Use only <strong>official Bybit support</strong> for assistance.
      </>,
    ],
    verify:
      "Do not resume normal activity until you have identified and addressed the source of the suspicious access.",
  },
];

// Migrated directly from the general VBYT Secure Accounts guide.
export const bybitTopics: SecureAccountTopic[] = sourceGuides.map((guide, index) => ({
  ...guide,
  id: "bybit-" + String(index + 1).padStart(2, "0"),
}));
