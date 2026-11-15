export type EvidenceClue = { key: string; number: string; title: string; prompt: string; detail: string };
export type EvidenceScenario = { title: string; description?: string | null; scenario_text?: string | null };

export function getChallengeEvidence(challenge: EvidenceScenario | null): EvidenceClue[] {
  if (!challenge) return [];

  // Keep evidence tied to this challenge, including legacy records with no
  // scenario text. Tailor the investigation prompts when the threat is clear.
  const scenario = challenge.scenario_text?.trim() || challenge.description?.trim() || challenge.title.trim();
  const signal = `${challenge.title} ${scenario}`.toLowerCase();
  const base: EvidenceClue[] = [
    {
      key: "challenge-scenario",
      number: "01",
      title: "Read this challenge's scenario",
      prompt: challenge.title,
      detail: scenario,
    },
    {
      key: "challenge-risk",
      number: "02",
      title: "Identify the specific risk",
      prompt: challenge.description?.trim() || challenge.title,
      detail: `Focus on the risk described in this challenge: ${scenario} Separate observable facts from assumptions.`,
    },
    {
      key: "challenge-verification",
      number: "03",
      title: "Choose a verification step",
      prompt: "What can you check independently before acting?",
      detail: "Use a trusted source or channel separate from the original claim. Do not rely only on pressure, appearances, or proof supplied by the requester.",
    },
  ];

  if (/otp|one.time|verification code|authentication code|sign.in code|recovery code/.test(signal)) {
    base[1] = { ...base[1], title: "Check why the code was issued", detail: "An unexpected code may mean someone initiated a sign-in or recovery attempt. Check whether you requested it, and never share it with another person." };
    base[2] = { ...base[2], title: "Check the account directly", detail: "Open the genuine service yourself and review recent activity. Keep the code private and secure the account if you did not initiate the request." };
  } else if (/payment|transfer|bank|pos|recipient|funds|invoice|transaction/.test(signal)) {
    base[1] = { ...base[1], title: "Verify transaction details", detail: "Check the amount, recipient, reference, and final status in your own official banking or payment service. Screenshots or another person's claim are not proof of settled funds." };
    base[2] = { ...base[2], title: "Confirm before authorising or releasing", detail: "Verify the payment through an independent official channel. If the details or status are unclear, pause rather than approving the transfer or releasing goods." };
  } else if (/phish|link|website|url|domain|login page|sign.in page/.test(signal)) {
    base[1] = { ...base[1], title: "Inspect the sender and destination", detail: "A familiar logo or display name does not prove a page is genuine. Check the destination carefully without entering credentials or payment details." };
    base[2] = { ...base[2], title: "Reach the service independently", detail: "Open the official app or use a known, trusted address rather than the supplied link. Check the claim inside the genuine service." };
  } else if (/password|passphrase|recovery phrase|private key|crypto wallet|seed phrase/.test(signal)) {
    base[1] = { ...base[1], title: "Identify the secret being requested", detail: "Passwords, private keys, seed phrases, and recovery phrases can grant access. Treat requests to disclose them as high risk." };
    base[2] = { ...base[2], title: "Use the genuine service or wallet", detail: "Do not reveal the secret to a person or enter it into an unexpected page. Reach the official wallet or service independently and follow trusted recovery guidance." };
  } else if (/account|session|device|phone|login|security alert|access/.test(signal)) {
    base[1] = { ...base[1], title: "Check what access may be exposed", detail: "Review the actual account, device, session, or alert described in this challenge. Do not assume an unexpected message is genuine." };
    base[2] = { ...base[2], title: "Verify and secure access directly", detail: "Open the genuine service yourself, review recent activity and unfamiliar sessions, and use a trusted device for recovery if compromise is suspected." };
  }
  return base;
}
