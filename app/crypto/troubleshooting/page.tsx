import { Hero, Card, Explain } from "@/components/ui";

type TroubleshootingStep = {
  title: string;
  text: string;
};

type TroubleshootingTopic = {
  title: string;
  text: string;
  steps?: TroubleshootingStep[];
};

type TroubleshootingSection = {
  title: string;
  description: string;
  topics?: TroubleshootingTopic[];
};

const sections: TroubleshootingSection[] = [
  {

  title: "Wallet & access problems",
  description:
    "Work through the checks in order when you cannot access a wallet, an account or an asset, or when the wallet interface does not show what you expect.",
  topics: [
    {
      title: "Recovery phrase lost",
      text:
        "Losing a recovery phrase is different from losing access to a wallet that is still available on a device.",
      steps: [
        {
          title: "1. Stop and determine what you still have access to",
          text:
            "Do not immediately uninstall the wallet, reset the device or create a new wallet. First determine whether the wallet is still accessible on the device you normally use.",
        },
        {
          title: "2. Check whether the wallet is currently unlocked",
          text:
            "If you can still open the wallet and see the correct account, do not make unnecessary changes. Your immediate priority is preserving access while following the wallet provider's legitimate recovery guidance.",
        },
        {
          title: "3. Identify the wallet provider",
          text:
            "Confirm which wallet application or service you are using. Use only its official documentation when determining available recovery options.",
        },
        {
          title: "4. Determine whether another legitimate recovery method exists",
          text:
            "Some wallet systems may provide specific recovery or backup mechanisms. Follow only the provider's documented process.",
        },
        {
          title: "5. Do not trust recovery offers from strangers",
          text:
            "Anyone who contacts you claiming they can recover your wallet and asks for your recovery phrase, private key, password or payment should be treated as suspicious.",
        },
        {
          title: "6. If access is still available, protect it",
          text:
            "Avoid experimenting with the wallet while you are uncertain about the recovery situation. Follow the wallet provider's official security and backup guidance.",
        },
      ],
    },

    {
      title: "Recovery phrase exposed",
      text:
        "If someone may have obtained your recovery phrase, treat the wallet as potentially compromised.",
      steps: [
        {
          title: "1. Stop using the exposed wallet for new deposits",
          text:
            "Do not assume that the wallet is still safe simply because the assets are currently visible.",
        },
        {
          title: "2. Do not test the phrase on another website",
          text:
            "Never enter the recovery phrase into a website, form, support chat or unsolicited recovery tool to 'check' whether it works.",
        },
        {
          title: "3. Determine what may have been exposed",
          text:
            "Consider when and where the phrase was exposed and whether anyone else may have obtained it.",
        },
        {
          title: "4. Use a trusted wallet recovery process",
          text:
            "Follow the wallet provider's legitimate documentation for creating or securing a new wallet and moving remaining assets where appropriate.",
        },
        {
          title: "5. Check the blockchain before moving anything",
          text:
            "Where appropriate, inspect the wallet address and transaction history using the relevant blockchain explorer so you understand the current state before taking further action.",
        },
        {
          title: "6. Ignore recovery scammers",
          text:
            "Be especially cautious of anyone promising guaranteed recovery, asking for your recovery phrase or requesting remote access to your device.",
        },
      ],
    },

    {
      title: "Private key exposed",
      text:
        "An exposed private key should be treated as a serious security event because it may provide control over the associated account.",
      steps: [
        {
          title: "1. Stop exposing the key",
          text:
            "Do not paste the private key into another website, chat, form or support conversation.",
        },
        {
          title: "2. Determine which account is affected",
          text:
            "Identify the wallet address associated with the exposed key and check the relevant blockchain network.",
        },
        {
          title: "3. Check the blockchain activity",
          text:
            "Use a trusted blockchain explorer to check whether unexpected transactions have occurred.",
        },
        {
          title: "4. Treat remaining assets as potentially at risk",
          text:
            "Do not assume that assets are safe simply because no unauthorized transaction has appeared yet.",
        },
        {
          title: "5. Follow the wallet provider's trusted migration guidance",
          text:
            "Where appropriate, move remaining assets to a newly secured wallet using a legitimate recovery or migration process.",
        },
        {
          title: "6. Get specialist help if you are uncertain",
          text:
            "If you cannot determine what happened or what can safely be moved, stop before signing further transactions and request appropriate assistance.",
        },
      ],
    },

    {
      title: "Missing token",
      text:
        "A token can exist on-chain without appearing in the wallet interface. Work through these checks before assuming the asset is gone.",
      steps: [
        {
          title: "1. Stop before sending the token again",
          text:
            "Do not make another transaction simply because the wallet interface does not show the expected balance.",
        },
        {
          title: "2. Check the selected network",
          text:
            "Confirm that the wallet is currently displaying the same blockchain network on which the token was received.",
        },
        {
          title: "3. Check the wallet address",
          text:
            "Confirm that the account or wallet address currently displayed is the address that should contain the token.",
        },
        {
          title: "4. Update the wallet application",
          text:
            "Make sure the wallet application or wallet interface is up to date. Use only the legitimate wallet website or official application store.",
        },
        {
          title: "5. Check the blockchain explorer",
          text:
            "Search the wallet address on the appropriate blockchain explorer. Check the token balance, transaction history, network and transaction status.",
        },
        {
          title: "6. Compare the blockchain record with the wallet",
          text:
            "If the explorer shows the token but the wallet does not, the problem may be with the wallet's display or token configuration rather than the underlying blockchain record.",
        },
        {
          title: "7. Check token display or import support",
          text:
            "If the wallet supports adding or displaying tokens manually, use legitimate token-contract information from a trustworthy source. Never copy contract information from an unsolicited message.",
        },
        {
          title: "8. If it still does not appear, stop experimenting",
          text:
            "Do not randomly change RPC settings, install unknown wallet software or provide your recovery credentials to someone claiming to fix the problem.",
        },
      ],
    },

    {
      title: "Token contract / display problem",
      text:
        "The blockchain may contain the asset even when the wallet interface does not automatically display it.",
      steps: [
        {
          title: "1. Confirm the network",
          text:
            "Make sure you are viewing the network where the token actually exists.",
        },
        {
          title: "2. Confirm the wallet address",
          text:
            "Make sure you are looking at the account that actually received the asset.",
        },
        {
          title: "3. Check the asset on-chain",
          text:
            "Use the relevant blockchain explorer to verify that the token balance or transaction exists for the wallet address.",
        },
        {
          title: "4. Verify the token contract",
          text:
            "Obtain the token contract information from a legitimate source associated with the project or trusted blockchain information.",
        },
        {
          title: "5. Use the wallet's supported token-display function",
          text:
            "If the wallet supports custom token display, add the asset using the wallet's legitimate interface.",
        },
        {
          title: "6. Never use a suspicious token contract",
          text:
            "Do not add or interact with a token simply because someone sent you a contract address or told you that it will unlock missing funds.",
        },
      ],
    },

    {
      title: "Wrong network",
      text:
        "The same or similar asset names can exist on different blockchain networks. First establish where the transaction actually occurred.",
      steps: [
        {
          title: "1. Stop sending additional funds",
          text:
            "Do not send another transaction until you understand which network was used.",
        },
        {
          title: "2. Check the sending network",
          text:
            "Look at the original transaction and identify the blockchain network on which it was submitted.",
        },
        {
          title: "3. Check the receiving network",
          text:
            "Confirm which network the receiving wallet, exchange or service actually supports.",
        },
        {
          title: "4. Check the destination address",
          text:
            "Confirm the exact address involved in the transaction.",
        },
        {
          title: "5. Check the blockchain explorer",
          text:
            "Use the explorer for the relevant network to determine whether the transaction was confirmed and where the asset was recorded.",
        },
        {
          title: "6. Follow the receiving service's official recovery guidance",
          text:
            "If an exchange or other service received an asset through an unsupported network, use only that service's legitimate recovery process.",
        },
      ],
    },

    {
      title: "RPC / network configuration",
      text:
        "An incorrect RPC or network configuration can make a wallet interface appear incomplete even when the underlying blockchain record remains intact.",
      steps: [
        {
          title: "1. Do not assume the asset is gone",
          text:
            "A missing balance in the wallet interface does not automatically mean that the blockchain asset has disappeared.",
        },
        {
          title: "2. Confirm the selected network",
          text:
            "Check that the wallet is connected to the intended blockchain network.",
        },
        {
          title: "3. Check the address on a trusted explorer",
          text:
            "Use the appropriate blockchain explorer to compare the wallet's displayed information with the blockchain record.",
        },
        {
          title: "4. Compare network settings with official documentation",
          text:
            "If the network configuration appears incorrect, use the wallet provider's official documentation rather than an unsolicited RPC configuration.",
        },
        {
          title: "5. Avoid random RPC addresses",
          text:
            "Do not copy network settings from unknown websites, social-media posts or private messages.",
        },
        {
          title: "6. Recheck the wallet after correcting the configuration",
          text:
            "Once the legitimate configuration has been restored, check the network, address and asset display again.",
        },
      ],
    },

    {
      title: "Wallet restored but assets are missing",
      text:
        "Restoring a wallet does not always mean that the same account, network and token display settings are immediately visible.",
      steps: [
        {
          title: "1. Confirm that the restoration succeeded",
          text:
            "Make sure the wallet application is functioning normally and that you are not looking at an empty or newly created account.",
        },
        {
          title: "2. Check the wallet account",
          text:
            "Compare the currently displayed wallet address with the address that previously held the assets.",
        },
        {
          title: "3. Check the network",
          text:
            "Confirm that the wallet is displaying the same blockchain network where the assets were held.",
        },
        {
          title: "4. Check the blockchain explorer",
          text:
            "Search the expected wallet address on the relevant explorer and inspect the transaction history and token balances.",
        },
        {
          title: "5. Check token display settings",
          text:
            "If the blockchain shows the asset but the wallet does not, check whether the token needs to be displayed or imported through the wallet's legitimate interface.",
        },
        {
          title: "6. Do not restore the wallet repeatedly using random methods",
          text:
            "Avoid entering recovery credentials into unfamiliar websites or applications simply because the assets are not immediately visible.",
        },
        {
          title: "7. Escalate if the blockchain record and wallet do not match",
          text:
            "If you have verified the address and network but still cannot understand the discrepancy, stop before taking another high-impact action and request appropriate assistance.",
        },
      ],
    },
  ],
},

  
  {
    title: "Transaction problems",
    description:
      "Work through practical checks when a crypto transaction is pending, failed, reverted, sent to the wrong address or has not reached the recipient.",
    topics: [
      {
        title: "Transaction pending",
        text:
          "A pending transaction should be investigated before you submit another transaction. First establish what the blockchain shows and what your wallet or exchange is reporting.",
        steps: [
          {
            title: "1. Find the transaction hash",
            text:
              "Open your wallet or exchange and locate the transaction hash, also called a transaction ID or TxID, if one is available.",
          },
          {
            title: "2. Check the transaction on the correct blockchain explorer",
            text:
              "Open the explorer for the network used by the transaction and search for the transaction hash.",
          },
          {
            title: "3. Check the transaction status",
            text:
              "Determine whether the blockchain shows the transaction as pending, confirmed, failed or otherwise unresolved.",
          },
          {
            title: "4. Confirm the network and destination",
            text:
              "Check that the transaction was submitted on the intended network and that the destination address is the one you expected.",
          },
          {
            title: "5. Do not immediately send the transaction again",
            text:
              "Submitting another transaction before understanding the first one could result in an unintended duplicate payment or transfer.",
          },
          {
            title: "6. If it remains unresolved, contact the wallet or exchange's official support",
            text:
              "If the transaction remains pending and you cannot determine why, contact the official customer-support channel of the wallet, exchange or service you used. They may have access to information that this platform cannot access.",
          },
          {
            title: "7. Never give support your security credentials",
            text:
              "Legitimate support should not require your recovery phrase, private key, password, PIN or OTP. Use only the official support channel.",
          },
        ],
      },

      {
        title: "Transaction failed",
        text:
          "A failed transaction should be understood before you try it again. The blockchain record may provide useful information about what went wrong.",
        steps: [
          {
            title: "1. Find the transaction hash",
            text:
              "Locate the failed transaction in your wallet or exchange and copy the transaction hash if available.",
          },
          {
            title: "2. Check the transaction on the correct explorer",
            text:
              "Search the transaction hash using the blockchain explorer for the network involved.",
          },
          {
            title: "3. Read the available failure information",
            text:
              "Look for information about insufficient gas, rejected execution, token approval, contract restrictions or other available reasons for failure.",
          },
          {
            title: "4. Check the wallet and network",
            text:
              "Confirm that you are using the intended wallet account and blockchain network.",
          },
          {
            title: "5. Check the required network fee",
            text:
              "Make sure the wallet has enough of the network's required native asset to pay the transaction fee.",
          },
          {
            title: "6. Correct the identified problem before retrying",
            text:
              "Do not repeatedly submit the same transaction without understanding the reason for failure.",
          },
          {
            title: "7. Contact the wallet, exchange or service if necessary",
            text:
              "If the reason remains unclear, use the official support channel of the wallet, exchange or service involved.",
          },
        ],
      },

      {
        title: "Transaction reverted",
        text:
          "A reverted transaction does not automatically mean that the underlying assets have disappeared. Check what happened on-chain before taking another action.",
        steps: [
          {
            title: "1. Find the transaction hash",
            text:
              "Locate the transaction and open its details in the relevant blockchain explorer.",
          },
          {
            title: "2. Confirm that the transaction actually reverted",
            text:
              "Check the explorer's transaction status rather than relying only on the wallet's notification.",
          },
          {
            title: "3. Check the transaction details",
            text:
              "Review the asset, destination, transaction fee and available failure or revert information.",
          },
          {
            title: "4. Check whether the expected assets remain available",
            text:
              "Compare the wallet balance and blockchain record before assuming that the assets have been lost.",
          },
          {
            title: "5. Identify the likely reason",
            text:
              "Where information is available, determine whether the problem involved gas, slippage, token approval, contract conditions or another restriction.",
          },
          {
            title: "6. Do not repeatedly retry blindly",
            text:
              "Correct the underlying problem first. Repeated attempts may consume additional network fees.",
          },
        ],
      },

      {
        title: "Wrong address",
        text:
          "If crypto was sent to the wrong address, determine exactly what happened on-chain and preserve the transaction information before taking another action.",
        steps: [
          {
            title: "1. Stop sending additional funds",
            text:
              "Do not send another transaction in an attempt to fix the first one until you understand what happened.",
          },
          {
            title: "2. Find the transaction hash",
            text:
              "Locate the transaction and save the transaction hash.",
          },
          {
            title: "3. Confirm the destination address",
            text:
              "Check the blockchain record and compare the destination address with the address you intended to use.",
          },
          {
            title: "4. Confirm the asset and network",
            text:
              "Make sure you are investigating the correct asset and blockchain network.",
          },
          {
            title: "5. Determine who controls the destination",
            text:
              "If the destination belongs to another wallet or service, determine whether you know or can identify the recipient.",
          },
          {
            title: "6. Contact the relevant service if applicable",
            text:
              "If the address belongs to an exchange or other service, contact that service through its official support channel and provide the transaction information they request.",
          },
          {
            title: "7. Be cautious about recovery promises",
            text:
              "No stranger can guarantee recovery simply because they have your transaction hash. Never provide your recovery phrase or private key.",
          },
        ],
      },

      {
        title: "Wrong amount",
        text:
          "A wrong amount can result from an incorrect decimal, asset, unit or transaction entry. Verify the confirmed transaction before sending anything else.",
        steps: [
          {
            title: "1. Check the asset",
            text:
              "Confirm that the transaction involved the asset you intended to send.",
          },
          {
            title: "2. Check the exact amount",
            text:
              "Compare the amount you intended to send with the amount shown in the transaction record.",
          },
          {
            title: "3. Check decimals and units",
            text:
              "Make sure the amount was not changed by an incorrect decimal or unit conversion.",
          },
          {
            title: "4. Separate the amount from the network fee",
            text:
              "Check the transaction fee separately so you do not mistake the network fee for part of the amount transferred.",
          },
          {
            title: "5. Confirm the transaction on-chain",
            text:
              "Use the relevant blockchain explorer to establish exactly how much was recorded.",
          },
          {
            title: "6. Stop before making another transfer",
            text:
              "If a correction is necessary, verify the recipient, asset, amount and network again before signing anything.",
          },
        ],
      },

      {
        title: "Recipient has not received the crypto",
        text:
          "Before sending another transaction, determine whether the first transaction was confirmed and whether the recipient is checking the correct address and network.",
        steps: [
          {
            title: "1. Find the transaction hash",
            text:
              "Locate the transaction hash in your wallet or exchange.",
          },
          {
            title: "2. Check whether the transaction is confirmed",
            text:
              "Use the appropriate blockchain explorer to determine whether the transaction has been confirmed.",
          },
          {
            title: "3. Check the destination address",
            text:
              "Compare the destination address on-chain with the recipient's intended wallet address.",
          },
          {
            title: "4. Confirm the network",
            text:
              "Make sure the recipient is checking the same blockchain network on which the transaction was sent.",
          },
          {
            title: "5. Check whether the asset is displayed",
            text:
              "If the blockchain shows the asset at the correct address but the recipient's wallet does not display it, use the wallet/token-display troubleshooting guidance.",
          },
          {
            title: "6. Do not send another transaction yet",
            text:
              "Wait until the first transaction has been properly investigated. A second transfer could create an unintended duplicate.",
          },
          {
            title: "7. Contact the relevant service if necessary",
            text:
              "If the transaction went through an exchange or other custodial service and the status cannot be resolved, contact that service's official support.",
          },
        ],
      },

      {
        title: "Insufficient gas",
        text:
          "A wallet can contain the token you want to transfer while still lacking enough of the network's native asset to pay the transaction fee.",
        steps: [
          {
            title: "1. Identify the blockchain network",
            text:
              "Confirm which network the transaction is using.",
          },
          {
            title: "2. Identify the required fee asset",
            text:
              "Check which native asset the network requires for transaction fees.",
          },
          {
            title: "3. Check your available fee balance",
            text:
              "Confirm whether the wallet has enough of the required native asset to cover the transaction fee.",
          },
          {
            title: "4. Check the estimated fee",
            text:
              "Review the wallet's current network-fee estimate before approving another transaction.",
          },
          {
            title: "5. Do not use a random service to obtain gas",
            text:
              "Avoid unsolicited links, websites or people offering to 'unlock' your wallet or provide gas in exchange for sensitive information.",
          },
          {
            title: "6. If necessary, obtain the required fee asset through a trusted method",
            text:
              "Use a legitimate exchange, wallet or other trusted method appropriate for the network.",
          },
        ],
      },
    ],
  },

  {
    title: "Crypto swaps | DEX",
    description:
      "Understand why decentralized-exchange swaps fail, remain pending or produce unexpected results.",
    topics: [
      {
        title: "Swap failed",
        text:
          "A failed swap may involve insufficient gas, low liquidity, slippage settings, token approval, network conditions or contract-specific restrictions.",
      },
      {
        title: "Slippage tolerance too low",
        text:
          "If the permitted price movement is too small, a swap may fail when the market moves before execution. Do not increase slippage blindly.",
      },
      {
        title: "Insufficient liquidity",
        text:
          "A trading pair with limited liquidity may not be able to execute the requested swap at the expected price.",
      },
      {
        title: "Not enough gas",
        text:
          "A wallet may contain enough of the token being swapped but not enough of the network's native asset to pay the transaction fee.",
      },
      {
        title: "Token approval not completed",
        text:
          "Some decentralized exchanges require permission for a contract to interact with a token before the swap can proceed.",
      },
      {
        title: "Minimum received not satisfied",
        text:
          "A swap can fail when the amount that would be received falls below the minimum allowed by the transaction settings.",
      },
      {
        title: "Wrong network",
        text:
          "Make sure the wallet and decentralized exchange are operating on the intended blockchain network and that the token exists on that network.",
      },
      {
        title: "Suspicious swap website",
        text:
          "Verify the exchange domain independently before connecting your wallet. Do not use an unfamiliar link simply because someone sent it to you.",
      },
    ],
  },

  {
    title: "Centralized exchange",
    description:
      "Learn how common buying, selling and order problems work on centralized exchanges.",
    topics: [
      {
        title: "Market order",
        text:
          "A market order attempts to execute using available market liquidity. The final execution price can differ from the price you saw moments earlier.",
      },
      {
        title: "Limit order",
        text:
          "A limit order specifies the price at which you are willing to buy or sell. It may remain open if the market never reaches that price.",
      },
      {
        title: "Order not filling",
        text:
          "Check whether the order is a limit order, whether the selected price has been reached and whether the order remains open.",
      },
      {
        title: "Partially filled order",
        text:
          "An order may execute only part of the requested amount when available market liquidity does not immediately satisfy the entire order.",
      },
      {
        title: "Minimum order size",
        text:
          "An exchange may require a minimum amount for a particular trading pair. Check the exchange's current order requirements.",
      },
      {
        title: "Insufficient balance",
        text:
          "Available balance may be reduced by fees, open orders or other reserved funds. Check the exchange's displayed available balance.",
      },
      {
        title: "Buying crypto",
        text:
          "Before buying, check the asset, trading pair, price, amount, fees, minimum order requirements and final order details.",
      },
      {
        title: "Selling crypto",
        text:
          "Before selling, confirm the asset, amount, order type, price, fees and destination of the resulting funds.",
      },
    ],
  },

  {
    title: "Gas & network fees",
    description:
      "Understand why transactions require fees and why having the asset itself may not always be enough.",
    topics: [
      {
        title: "What is gas?",
        text:
          "Gas is a way of measuring computational work on certain blockchain networks. Users generally pay a network fee for transactions.",
      },
      {
        title: "Why do I need another coin for fees?",
        text:
          "Some networks use their native asset to pay transaction fees even when the token being transferred is a different asset.",
      },
      {
        title: "Gas estimate is high",
        text:
          "Network activity, transaction complexity and current conditions can affect estimated fees. Review the transaction before approving it.",
      },
      {
        title: "Transaction failed because of gas",
        text:
          "Check whether the wallet has enough of the required native asset and whether the network is experiencing congestion.",
      },
    ],
  },

  {
    title: "Wallet & Web3 security",
    description:
      "Protect yourself when connecting wallets, signing messages or interacting with decentralized applications.",
    topics: [
      {
        title: "Suspicious wallet connection",
        text:
          "Verify the website independently before connecting your wallet. A wallet connection request is not proof that the website is legitimate.",
      },
      {
        title: "Suspicious signature",
        text:
          "Do not sign a request that you do not understand. Review what the wallet is asking you to approve before continuing.",
      },
      {
        title: "Token approval",
        text:
          "Some applications request permission to interact with tokens. Understand the permission being requested and review unnecessary approvals.",
      },
      {
        title: "Fake wallet support",
        text:
          "Use the wallet provider's legitimate support channel. Be suspicious of anyone asking for recovery credentials, remote access or payment for guaranteed recovery.",
      },
      {
        title: "Outdated wallet",
        text:
          "Update wallets only through legitimate distribution channels. Never enter recovery credentials into an alleged update page.",
      },
    ],
  },

  {
    title: "Crypto scams & emergencies",
    description:
      "Know what to do when crypto has already been sent, exposed or connected to something suspicious.",
    topics: [
      {
        title: "I think my wallet is compromised",
        text:
          "Stop interacting with suspicious applications and avoid signing new requests. Prioritize containment and protect remaining assets through a trusted process.",
      },
      {
        title: "I sent crypto to a scammer",
        text:
          "Preserve transaction hashes, wallet addresses, messages and other useful evidence. Be extremely cautious of anyone promising guaranteed recovery.",
      },
      {
        title: "I connected my wallet to a suspicious website",
        text:
          "Stop interacting with the site and review the wallet's connected applications and approvals using trusted methods.",
      },
      {
        title: "I signed something suspicious",
        text:
          "Record what happened and determine what the signature or transaction actually did. Do not approve additional requests while investigating.",
      },
      {
        title: "Crypto investment scam",
        text:
          "Be cautious of guaranteed returns, withdrawal fees, urgent deposits, fake dashboards and requests to send more crypto before releasing supposed profits.",
      },
    ],
  },
];

export default function CryptoTroubleshooting() {
  return (
    <main>
      <Hero
        eyebrow="CRYPTO SECURITY & TROUBLESHOOTING CENTER"
        title="Understand the problem before you make it worse."
      >
        A deeper learning and troubleshooting environment for wallets,
        transactions, swaps, exchanges, networks and crypto security incidents.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with evidence, not assumptions.</strong>

          <p>
            When a crypto problem occurs, first determine what actually
            happened. A wallet interface can sometimes display incomplete or
            misleading information about the underlying blockchain state.
          </p>

          <p>
            Where appropriate, check the wallet address, network, transaction
            hash and blockchain record before taking another high-impact
            action.
          </p>

          <Explain term="What should I do if I am unsure?">
            Stop before sending another transaction or signing another request.
            Do not enter recovery credentials into a website or give them to
            someone claiming to provide support.
          </Explain>
        </div>
      </section>

      {sections.map((section) => (
        <section className="section" key={section.title}>
          <div className="section-heading">
            <small>CRYPTO LEARNING</small>

            <h2>{section.title}</h2>

            <p>{section.description}</p>
          </div>

          <div className="grid">
            {section.topics?.map((topic) => (
              <Card title={topic.title} key={topic.title}>
  <p>{topic.text}</p>

  <Explain term="Click to see troubleshooting steps">
    {topic.steps?.map((step) => (
      <div key={step.title}>
        <strong>{step.title}</strong>
        <p>{step.text}</p>
      </div>
    ))}

    <p>
      <strong>VERIFY BEFORE YOU TRUST.</strong>{" "}
      Do not take another high-impact crypto action until you understand
      what the blockchain record and wallet interface are showing.
    </p>
  </Explain>
</Card>
            ))}
          </div>
        </section>
      ))}

     <section className="section narrow">
  <div className="callout">
    <strong>Still need help?</strong>

    <p>
      If you have worked through the relevant troubleshooting steps and the
      problem is still unresolved, stop before making another transaction,
      signing another request or changing important wallet settings.
    </p>

    <p>
      This platform can help you understand the problem and identify the
      appropriate next step, but it cannot access or control your wallet,
      exchange account or blockchain account on your behalf.
    </p>

    <div className="stack">
      <a className="button primary" href="/verify/crypto-transaction">
        Verify a Crypto Transaction →
      </a>

      <a className="button" href="/assistant">
        Get General Security Help →
      </a>

      <a className="button" href="/consultancy">
        Request Professional Consultation →
      </a>
    </div>
  </div>
</section>

<section className="section narrow">
  <div className="result">
    <strong>Crypto-specific assistance</strong>

    <p>
      Some cryptocurrency problems require specialised knowledge. General
      platform support should not guess at high-risk wallet, transaction or
      blockchain instructions.
    </p>

    <p>
      If your situation requires specialist crypto knowledge, request
      appropriate specialist assistance rather than following unverified
      instructions from someone claiming to help.
    </p>

    <Explain term="What can general support help with?">
      General support can help you navigate the platform, understand which
      workflow is appropriate and escalate your request. They should not ask
      for your recovery phrase, private key or other authentication secrets.
    </Explain>

    <Explain term="When should I request specialist help?">
      Consider specialist assistance when the issue involves a potentially
      compromised wallet, unusual blockchain behaviour, a complex transaction,
      a failed swap, exchange-order problems or another situation you cannot
      safely resolve using the available guidance.
    </Explain>
  </div>
</section>

      <section className="section narrow">
        <div className="callout">
          <strong>Important crypto safety rule</strong>

          <p>
            Never give your recovery phrase or private key to a website,
            assistant, exchange representative or supposed support agent.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}