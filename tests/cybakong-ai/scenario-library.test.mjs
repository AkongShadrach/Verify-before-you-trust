import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const root = new URL("../../", import.meta.url);
const scenarioSource = await readFile(new URL("lib/cybakong-ai/scenario-library.ts", root), "utf8");

const compiledScenarios = ts.transpileModule(scenarioSource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const scenarioModule = await import(`data:text/javascript;base64,${Buffer.from(compiledScenarios).toString("base64")}`);


test("scenario library starts with a structured messaging, SMS and email collection", () => {
  assert.ok(scenarioModule.COACH_SCENARIOS.length >= 454);
  assert.equal(new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id)).size, scenarioModule.COACH_SCENARIOS.length);
  for (const scenario of scenarioModule.COACH_SCENARIOS) {
    assert.ok(scenario.id);
    assert.ok(scenario.title);
    assert.ok(scenario.platforms.length);
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length);
    assert.ok(scenario.steps.length);
    assert.ok(scenario.ifAffected.length);
    assert.ok(scenario.prevention.length);
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), scenario.id + " " + field + " must be an array");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), scenario.id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.lesson);
    assert.equal(typeof scenario.lesson, "string");
    assert.ok(scenario.lesson.trim().length > 0);
  }
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "energy"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "agriculture"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "messaging"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "sms"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "email"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "financial"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "device"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "crypto"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "privacy"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "opportunities"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "ai-scams"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "authentication"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "browser"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "network"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "cloud"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "mobile-telecom"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "workplace"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "healthcare"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "public-services"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "education"));
});

test("alternative descriptions resolve to the same canonical scenario", () => {
  const first = scenarioModule.matchCoachScenario("My supplier emailed new bank details for payment");
  const second = scenarioModule.matchCoachScenario("A vendor says future invoices must go to another account");
  assert.equal(first?.id, "EMAIL-004");
  assert.equal(second?.id, "EMAIL-004");
});


test("expanded collection covers Telegram, impersonation, account recovery and suspicious links", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["MSG-TG-001", "MSG-TG-010", "MSG-IMP-001", "MSG-IMP-007", "MSG-REC-001", "MSG-REC-002", "MSG-LINK-001", "MSG-LINK-005", "FIN-BANK-001", "FIN-BANK-020"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
});

test("financial fraud expressions map to their intended scenario", () => {
  assert.equal(scenarioModule.matchCoachScenario("Buyer sent fake transfer receipt but no money entered my account")?.id, "FIN-BANK-001");
  assert.equal(scenarioModule.matchCoachScenario("Caller says they are from my bank and asks for OTP")?.id, "FIN-BANK-002");
  assert.equal(scenarioModule.matchCoachScenario("Investment group guarantees daily returns")?.id, "FIN-BANK-010");
});

test("Telegram and impersonation expressions map to their intended scenario", () => {
  assert.equal(scenarioModule.matchCoachScenario("A Telegram admin wants my login code")?.id, "MSG-TG-001");
  assert.equal(scenarioModule.matchCoachScenario("My boss texted from a new number asking for urgent payment")?.id, "MSG-IMP-003");
  assert.equal(scenarioModule.matchCoachScenario("I sent my Telegram login code to someone")?.id, "MSG-REC-002");
});


test("marketplace, identity theft and social account scenarios are present and match common wording", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["MKT-001", "MKT-008", "ID-001", "ID-004", "SOC-001", "SOC-004"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Seller asks me to pay outside the marketplace")?.id, "MKT-001");
  assert.equal(scenarioModule.matchCoachScenario("Someone created a fake account with my pictures")?.id, "ID-004");
  assert.equal(scenarioModule.matchCoachScenario("My social media account was logged in from another country")?.id, "SOC-001");
});


test("device security and malware scenarios cover common compromise symptoms and recovery", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["DEV-001", "DEV-004", "DEV-005", "DEV-011", "DEV-012", "DEV-015"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  assert.equal(scenarioModule.matchCoachScenario("I installed an APK sent to me on WhatsApp")?.id, "DEV-001");
  assert.equal(scenarioModule.matchCoachScenario("I think someone installed spyware on my phone")?.id, "DEV-004");
  assert.equal(scenarioModule.matchCoachScenario("Caller asked me to install AnyDesk to fix my phone")?.id, "DEV-005");
  assert.equal(scenarioModule.matchCoachScenario("My phone was stolen and my bank apps are on it")?.id, "DEV-011");
  assert.equal(scenarioModule.matchCoachScenario("My files are locked and a message demands payment")?.id, "DEV-012");
});


test("crypto and digital asset scenarios cover wallet, transaction and exchange risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["CRYPTO-001", "CRYPTO-002", "CRYPTO-003", "CRYPTO-004", "CRYPTO-005", "CRYPTO-006", "CRYPTO-007", "CRYPTO-008", "CRYPTO-009", "CRYPTO-010", "CRYPTO-011", "CRYPTO-012", "CRYPTO-013", "CRYPTO-014"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Someone asked me for my crypto seed phrase")?.id, "CRYPTO-001");
  assert.equal(scenarioModule.matchCoachScenario("A website asks me to approve unlimited token spending")?.id, "CRYPTO-002");
  assert.equal(scenarioModule.matchCoachScenario("My wallet history shows a similar address I did not use")?.id, "CRYPTO-004");
  assert.equal(scenarioModule.matchCoachScenario("I sent USDT on the wrong network")?.id, "CRYPTO-005");
  assert.equal(scenarioModule.matchCoachScenario("Crypto exchange support says pay tax to unlock withdrawal")?.id, "CRYPTO-008");
  assert.equal(scenarioModule.matchCoachScenario("Someone logged into my crypto exchange account")?.id, "CRYPTO-010");
});


test("privacy scenarios cover personal data, location, breaches and sharing risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["PRIV-001", "PRIV-002", "PRIV-003", "PRIV-004", "PRIV-005", "PRIV-006", "PRIV-007", "PRIV-008", "PRIV-009", "PRIV-010", "PRIV-011", "PRIV-012", "PRIV-013", "PRIV-014", "PRIV-015"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Someone posted my home address online")?.id, "PRIV-002");
  assert.equal(scenarioModule.matchCoachScenario("I accidentally shared my live location with a group")?.id, "PRIV-003");
  assert.equal(scenarioModule.matchCoachScenario("A company emailed me that my personal data was breached")?.id, "PRIV-005");
  assert.equal(scenarioModule.matchCoachScenario("Is it safe to use my bank app on public wifi")?.id, "PRIV-007");
  assert.equal(scenarioModule.matchCoachScenario("I do not want social media to sync my address book")?.id, "PRIV-014");
});



test("employment, education, grants and online opportunity scams map to canonical guidance", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["OPP-001", "OPP-002", "OPP-003", "OPP-004", "OPP-005", "OPP-006", "OPP-007", "OPP-008", "OPP-009", "OPP-010", "OPP-011", "OPP-012", "OPP-013", "OPP-014", "OPP-015"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  assert.equal(scenarioModule.matchCoachScenario("They want an application fee before an interview")?.id, "OPP-001");
  assert.equal(scenarioModule.matchCoachScenario("Online task job says deposit money to unlock earnings")?.id, "OPP-004");
  assert.equal(scenarioModule.matchCoachScenario("I must pay to access a government bursary")?.id, "OPP-005");
  assert.equal(scenarioModule.matchCoachScenario("A government grant link asks me to register and pay")?.id, "OPP-007");
  assert.equal(scenarioModule.matchCoachScenario("An internship asks for my BVN before interview")?.id, "OPP-009");
  assert.equal(scenarioModule.matchCoachScenario("A tender agent wants a fee to release contract documents")?.id, "OPP-010");
  assert.equal(scenarioModule.matchCoachScenario("An agent guarantees me a visa if I pay them")?.id, "OPP-012");
  assert.equal(scenarioModule.matchCoachScenario("HR emailed me to change my salary bank account")?.id, "OPP-014");
});


test("AI-enabled impersonation and synthetic media scenarios map to canonical guidance", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["AI-001", "AI-002", "AI-003", "AI-004", "AI-005", "AI-006", "AI-007", "AI-008", "AI-009", "AI-010", "AI-011", "AI-012"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A voice note sounds like my brother asking for emergency money")?.id, "AI-001");
  assert.equal(scenarioModule.matchCoachScenario("A video call showed my boss asking me to send money")?.id, "AI-002");
  assert.equal(scenarioModule.matchCoachScenario("A celebrity video guarantees returns on an investment")?.id, "AI-003");
  assert.equal(scenarioModule.matchCoachScenario("The CEO called asking me to urgently pay a new supplier")?.id, "AI-004");
  assert.equal(scenarioModule.matchCoachScenario("The person I met online only sends suspicious AI-looking photos")?.id, "AI-005");
  assert.equal(scenarioModule.matchCoachScenario("The recruiter interview was a strange video avatar asking for my bank details")?.id, "AI-006");
  assert.equal(scenarioModule.matchCoachScenario("Someone called using my daughter's voice saying she was kidnapped")?.id, "AI-007");
  assert.equal(scenarioModule.matchCoachScenario("An AI support bot on social media wants my OTP")?.id, "AI-008");
  assert.equal(scenarioModule.matchCoachScenario("A video of a politician saying something shocking is circulating")?.id, "AI-009");
  assert.equal(scenarioModule.matchCoachScenario("An AI trading bot guarantees daily profit if I deposit")?.id, "AI-010");
  assert.equal(scenarioModule.matchCoachScenario("A website asks me to record my face and ID for an unknown job")?.id, "AI-011");
  assert.equal(scenarioModule.matchCoachScenario("Someone sent me an AI video of myself asking for money")?.id, "AI-012");
});


test("authentication and account recovery scenarios cover modern sign-in risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (const id of ["AUTH-001", "AUTH-002", "AUTH-003", "AUTH-004", "AUTH-005", "AUTH-006", "AUTH-007", "AUTH-008", "AUTH-009", "AUTH-010", "AUTH-011", "AUTH-012", "AUTH-013", "AUTH-014", "AUTH-015"]) {
    assert.ok(ids.has(id), "missing " + id);
  }
  const byId = (id) => scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
  for (const id of ids) {
    if (!id.startsWith("AUTH-")) continue;
    const scenario = byId(id);
    assert.equal(scenario.category, "authentication");
    assert.equal(scenario.risk, "high");
    assert.ok(scenario.phrases.length >= 3);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
});


test("browser and web safety scenarios cover permissions, downloads and deceptive pages", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "WEB-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "browser");
    assert.ok(scenario.phrases.length >= 3);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
});


test("network security scenarios cover Wi-Fi, DNS, router and connected-device risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "NET-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "network");
    assert.ok(scenario.phrases.length >= 3);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
});


test("cloud storage scenarios cover account access, sharing, backups and recovery", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "CLOUD-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "cloud");
    assert.ok(scenario.phrases.length >= 3);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
});


test("mobile telecom scenarios cover SIM, carrier-account, porting and recovery risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "TEL-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "mobile-telecom");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("My phone number is being moved to another network without permission")?.id, "TEL-002");
  assert.equal(scenarioModule.matchCoachScenario("Someone asked me to send my SIM PIN or PUK code")?.id, "TEL-012");
  assert.equal(scenarioModule.matchCoachScenario("My number has been taken over by a SIM swap")?.id, "TEL-013");
});



test("IoT and smart-home scenarios cover distinct connected-device risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 12; n++) {
    const id = "IOT-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "iot");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.steps.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.ok(scenario.prevention.length >= 2);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("An unknown person has access to my smart door lock app")?.id, "IOT-002");
  assert.equal(scenarioModule.matchCoachScenario("The manufacturer no longer provides updates for my smart device")?.id, "IOT-009");
  assert.equal(scenarioModule.matchCoachScenario("I sold a smart device but forgot to remove my account")?.id, "IOT-012");
});


test("workplace and small-business scenarios cover distinct operational security risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "WORK-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "workplace");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.steps.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.ok(scenario.prevention.length >= 2);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A supplier emailed new bank details for an invoice")?.id, "WORK-002");
  assert.equal(scenarioModule.matchCoachScenario("My CEO sent an urgent message asking me to transfer company money")?.id, "WORK-003");
  assert.equal(scenarioModule.matchCoachScenario("A former employee can still access our company systems")?.id, "WORK-004");
  assert.equal(scenarioModule.matchCoachScenario("An employee's salary account was changed without their knowledge")?.id, "WORK-008");
  assert.equal(scenarioModule.matchCoachScenario("Our business backups are connected to the same network as every computer")?.id, "WORK-014");
});


test("travel and physical cybersecurity scenarios cover distinct journey risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "TRAVEL-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "travel");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.steps.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.ok(scenario.prevention.length >= 2);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A public USB charging station is asking me to connect my phone")?.id, "TRAVEL-001");
  assert.equal(scenarioModule.matchCoachScenario("The hotel Wi-Fi has two network names and I do not know which is real")?.id, "TRAVEL-002");
  assert.equal(scenarioModule.matchCoachScenario("A hotel messaged me to pay again through a different link")?.id, "TRAVEL-003");
  assert.equal(scenarioModule.matchCoachScenario("I lost my phone while travelling and my accounts are signed in")?.id, "TRAVEL-004");
  assert.equal(scenarioModule.matchCoachScenario("A travel agent wants me to send my passport to a personal WhatsApp number")?.id, "TRAVEL-005");
  assert.equal(scenarioModule.matchCoachScenario("I signed into Netflix on a hotel television and forgot to sign out")?.id, "TRAVEL-006");
  assert.equal(scenarioModule.matchCoachScenario("I need to check my email on a hotel lobby computer")?.id, "TRAVEL-007");
  assert.equal(scenarioModule.matchCoachScenario("I am travelling and worried about personal files on my phone being exposed")?.id, "TRAVEL-008");
  assert.equal(scenarioModule.matchCoachScenario("The apartment host gave me a shared Wi-Fi password used by many guests")?.id, "TRAVEL-009");
  assert.equal(scenarioModule.matchCoachScenario("A QR code on a hotel desk asks me to pay a service charge")?.id, "TRAVEL-010");
  assert.equal(scenarioModule.matchCoachScenario("Someone may have watched me enter my phone PIN on a bus")?.id, "TRAVEL-011");
  assert.equal(scenarioModule.matchCoachScenario("A travel agent sent me an eSIM QR code through an unknown link")?.id, "TRAVEL-012");
  assert.equal(scenarioModule.matchCoachScenario("I am travelling and my only copy of my documents is on my phone")?.id, "TRAVEL-013");
  assert.equal(scenarioModule.matchCoachScenario("A taxi driver says the ride app payment failed and sends me a new link")?.id, "TRAVEL-014");
  assert.equal(scenarioModule.matchCoachScenario("I received an airline email saying my account will be suspended unless I sign in")?.id, "TRAVEL-015");
});


test("healthcare cybersecurity scenarios cover patient accounts, records, pharmacy and telehealth risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "HEALTH-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "healthcare");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.steps.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.ok(scenario.prevention.length >= 2);
    assert.ok(scenario.lesson);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Someone logged into my hospital patient portal without permission")?.id, "HEALTH-001");
  assert.equal(scenarioModule.matchCoachScenario("Someone claims to be my clinic and wants me to confirm my identity in chat")?.id, "HEALTH-002");
  assert.equal(scenarioModule.matchCoachScenario("A video consultation link asks me to sign in with my email password")?.id, "HEALTH-003");
  assert.equal(scenarioModule.matchCoachScenario("Someone accessed my online pharmacy account")?.id, "HEALTH-004");
  assert.equal(scenarioModule.matchCoachScenario("A clinic says my medical records may have been exposed in a data breach")?.id, "HEALTH-005");
  assert.equal(scenarioModule.matchCoachScenario("Someone claiming to be my health insurer wants my policy login code")?.id, "HEALTH-006");
  assert.equal(scenarioModule.matchCoachScenario("My clinic appointment was cancelled but I did not cancel it")?.id, "HEALTH-007");
  assert.equal(scenarioModule.matchCoachScenario("A hospital sent me a payment link for a bill I do not recognise")?.id, "HEALTH-008");
  assert.equal(scenarioModule.matchCoachScenario("I opened my patient portal on a shared computer and forgot to sign out")?.id, "HEALTH-009");
  assert.equal(scenarioModule.matchCoachScenario("A clinic receptionist on WhatsApp wants a photo of my national ID")?.id, "HEALTH-010");
  assert.equal(scenarioModule.matchCoachScenario("A message says my medicine has been recalled and links to a replacement form")?.id, "HEALTH-011");
  assert.equal(scenarioModule.matchCoachScenario("A hospital staff account was accessed by someone outside the team")?.id, "HEALTH-012");
  assert.equal(scenarioModule.matchCoachScenario("A social media agent says they can recover my hospital portal for a fee")?.id, "HEALTH-013");
  assert.equal(scenarioModule.matchCoachScenario("Someone else is connected to my medical monitoring app")?.id, "HEALTH-014");
  assert.equal(scenarioModule.matchCoachScenario("Someone used my identity to register at a clinic")?.id, "HEALTH-015");
});


test("government portal and public-service scenarios cover distinct civic and utility risks", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "PUBLIC-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "public-services");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.steps.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.ok(scenario.prevention.length >= 2);
    assert.ok(scenario.lesson);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A government portal link asks me to enter my national identity details")?.id, "PUBLIC-001");
  assert.equal(scenarioModule.matchCoachScenario("Someone sent me a new bank account to pay my electricity bill")?.id, "PUBLIC-002");
  assert.equal(scenarioModule.matchCoachScenario("An online seller wants me to pay them for a discounted electricity meter token")?.id, "PUBLIC-003");
  assert.equal(scenarioModule.matchCoachScenario("Someone accessed my online tax account without permission")?.id, "PUBLIC-004");
  assert.equal(scenarioModule.matchCoachScenario("A tax office message says I have a refund but must enter my bank details")?.id, "PUBLIC-005");
  assert.equal(scenarioModule.matchCoachScenario("Someone changed the phone number on my digital identity account")?.id, "PUBLIC-006");
  assert.equal(scenarioModule.matchCoachScenario("A message says I qualify for a government subsidy if I register and pay a fee")?.id, "PUBLIC-007");
  assert.equal(scenarioModule.matchCoachScenario("A text says I have a traffic fine and must pay through a link today")?.id, "PUBLIC-008");
  assert.equal(scenarioModule.matchCoachScenario("I found a government service APK shared in a WhatsApp group")?.id, "PUBLIC-009");
  assert.equal(scenarioModule.matchCoachScenario("Someone used my public service account to change my address")?.id, "PUBLIC-010");
  assert.equal(scenarioModule.matchCoachScenario("A water company message says my supply will be disconnected unless I pay through a link")?.id, "PUBLIC-011");
  assert.equal(scenarioModule.matchCoachScenario("A records office emailed me an attachment asking for my portal password")?.id, "PUBLIC-012");
  assert.equal(scenarioModule.matchCoachScenario("Someone at my door claims to be a government inspector and wants my ID and bank details")?.id, "PUBLIC-013");
  assert.equal(scenarioModule.matchCoachScenario("A message says my transport card will expire unless I register through a link")?.id, "PUBLIC-014");
  assert.equal(scenarioModule.matchCoachScenario("I used a public government kiosk and may have left my account signed in")?.id, "PUBLIC-015");
});


test("education cybersecurity scenarios cover school systems, students, staff and families", () => {
  const ids = new Set(scenarioModule.COACH_SCENARIOS.map((item) => item.id));
  for (let n = 1; n <= 15; n++) {
    const id = "EDU-" + String(n).padStart(3, "0");
    assert.ok(ids.has(id), "missing " + id);
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.equal(scenario.category, "education");
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length >= 2);
    assert.ok(scenario.steps.length >= 2);
    assert.ok(scenario.ifAffected.length >= 2);
    assert.ok(scenario.prevention.length >= 2);
    assert.ok(scenario.lesson);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Someone logged into my school student portal without permission")?.id, "EDU-001");
  assert.equal(scenarioModule.matchCoachScenario("A message says my school learning portal will close unless I sign in through a link")?.id, "EDU-002");
  assert.equal(scenarioModule.matchCoachScenario("An unknown person joined my online class using a student's name")?.id, "EDU-003");
  assert.equal(scenarioModule.matchCoachScenario("Someone is sending messages from my school email account")?.id, "EDU-004");
  assert.equal(scenarioModule.matchCoachScenario("Someone claiming to be my child's teacher asked me to pay school fees into a personal account")?.id, "EDU-005");
  assert.equal(scenarioModule.matchCoachScenario("A link says my exam results are ready but asks for my email password")?.id, "EDU-006");
  assert.equal(scenarioModule.matchCoachScenario("An online exam requires me to download a proctoring app from a file-sharing link")?.id, "EDU-007");
  assert.equal(scenarioModule.matchCoachScenario("I used a school computer and forgot to sign out of my student account")?.id, "EDU-008");
  assert.equal(scenarioModule.matchCoachScenario("Someone accessed my parent school portal and viewed my child's details")?.id, "EDU-009");
  assert.equal(scenarioModule.matchCoachScenario("A classmate shared a school document link that lets anyone edit it")?.id, "EDU-010");
  assert.equal(scenarioModule.matchCoachScenario("My school says student records may have been exposed in a data breach")?.id, "EDU-011");
  assert.equal(scenarioModule.matchCoachScenario("A teacher's school account is sending strange attachments to parents")?.id, "EDU-012");
  assert.equal(scenarioModule.matchCoachScenario("A message asks me to pay school bus fees through a new personal account")?.id, "EDU-013");
  assert.equal(scenarioModule.matchCoachScenario("My child lost a school tablet that still has their school account signed in")?.id, "EDU-014");
  assert.equal(scenarioModule.matchCoachScenario("I received a school suspension notice from an unfamiliar email address")?.id, "EDU-015");
});


test("nonprofit and charity scenarios provide complete guidance and match alternate descriptions", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "NGO-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "nonprofit");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 3, id + " needs alternate descriptions");
    assert.ok(scenario.lesson && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Our NGO donor list may have leaked")?.id, "NGO-003");
  assert.equal(scenarioModule.matchCoachScenario("A supplier emailed our NGO new bank details for an invoice")?.id, "NGO-006");
  assert.equal(scenarioModule.matchCoachScenario("Our NGO Facebook page is posting fake donation links")?.id, "NGO-007");
  assert.equal(scenarioModule.matchCoachScenario("Our NGO computers show a ransomware message")?.id, "NGO-015");
});


test("media and journalism scenarios provide complete guidance and match alternate descriptions", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "MEDIA-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "media");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 3, id + " needs alternate descriptions");
    assert.ok(scenario.lesson && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A document containing my confidential source details was shared publicly")?.id, "MEDIA-002");
  assert.equal(scenarioModule.matchCoachScenario("Someone published an article on our website without approval")?.id, "MEDIA-004");
  assert.equal(scenarioModule.matchCoachScenario("A voice note supposedly from a public official may be AI generated")?.id, "MEDIA-008");
  assert.equal(scenarioModule.matchCoachScenario("Our newspaper website redirects visitors to an unfamiliar site")?.id, "MEDIA-015");
});

test("legal services scenarios provide complete guidance and match alternate descriptions", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "LEGAL-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "legal");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 3, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("I received a court summons by WhatsApp with a payment link")?.id, "LEGAL-002");
  assert.equal(scenarioModule.matchCoachScenario("My lawyer sent new bank details for paying legal fees")?.id, "LEGAL-003");
  assert.equal(scenarioModule.matchCoachScenario("A legal case file was accidentally shared with the public")?.id, "LEGAL-004");
  assert.equal(scenarioModule.matchCoachScenario("Someone claims they can secure bail if I pay them immediately")?.id, "LEGAL-012");
});


test("public safety and emergency scenarios provide complete guidance and match alternate descriptions", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "EMERG-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "emergency");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 3, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A message tells residents to evacuate to an unfamiliar location")?.id, "EMERG-002");
  assert.equal(scenarioModule.matchCoachScenario("Someone claiming to be an emergency officer is demanding money")?.id, "EMERG-003");
  assert.equal(scenarioModule.matchCoachScenario("A public post shows the live location of people waiting for rescue")?.id, "EMERG-014");
  assert.equal(scenarioModule.matchCoachScenario("A website claiming to dispatch rescuers asks me to create an account and pay")?.id, "EMERG-015");
});


test("insurance and claims scenarios provide complete guidance and match alternate descriptions", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "INS-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "insurance");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 3, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Someone claiming to be my insurance agent wants my policy login")?.id, "INS-002");
  assert.equal(scenarioModule.matchCoachScenario("My insurer emailed new bank details for paying my premium")?.id, "INS-004");
  assert.equal(scenarioModule.matchCoachScenario("A claims website asks me to sign in but the domain looks unfamiliar")?.id, "INS-006");
  assert.equal(scenarioModule.matchCoachScenario("Someone changed the beneficiary on my life insurance policy")?.id, "INS-011");
  assert.equal(scenarioModule.matchCoachScenario("Our insurance office files are encrypted and a ransom message appeared")?.id, "INS-015");
});

test("agriculture and agribusiness scenarios provide complete guidance and match alternate descriptions", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "AGR-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "agriculture");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 3, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A seller offered me unusually cheap fertiliser online")?.id, "AGR-001");
  assert.equal(scenarioModule.matchCoachScenario("Someone changed a worker's salary account without approval")?.id, "AGR-010");
  assert.equal(scenarioModule.matchCoachScenario("Our farm workers' live locations were shared in a public group")?.id, "AGR-014");
  assert.equal(scenarioModule.matchCoachScenario("Our farm office computers are encrypted by ransomware")?.id, "AGR-015");
});

test("discounted solar advert and escalating deposit-fee scam is recognised", () => {
  const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === "ENERGY-001");
  assert.ok(scenario);
  assert.equal(scenario.category, "energy");
  assert.equal(scenario.risk, "high");
  for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
    assert.ok(Array.isArray(scenario[field]), field + " must be an array");
    assert.ok(scenario[field].length >= 2, field + " must contain guidance");
    assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), field + " must contain non-empty strings");
  }
  assert.ok(scenario.phrases.length >= 3);
  assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
  assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
  assert.equal(scenarioModule.matchCoachScenario("A Facebook advert offers a very cheap solar panel package and asks for a deposit on WhatsApp")?.id, "ENERGY-001");
  assert.equal(scenarioModule.matchCoachScenario("I paid a deposit for solar equipment and the seller now demands more money for delivery")?.id, "ENERGY-001");
  assert.equal(scenarioModule.matchCoachScenario("The solar company keeps inventing new charges after I paid for the promotion")?.id, "ENERGY-001");
});


test("romance grooming, false overseas wealth, property-manager and remittance scams provide complete guidance", () => {
  const ids = Array.from({ length: 12 }, (_, index) => "ROM-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "romance");
    assert.equal(scenario.risk, "high");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 4, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("My online boyfriend says he is a rich man living abroad and wants to marry me")?.id, "ROM-001");
  assert.equal(scenarioModule.matchCoachScenario("My online partner is chatting with my parents and siblings to gain their trust")?.id, "ROM-002");
  assert.equal(scenarioModule.matchCoachScenario("A man abroad wants me to collect rent and supervise his Nigerian properties")?.id, "ROM-004");
  assert.equal(scenarioModule.matchCoachScenario("He promised to refund my 200000 and add 500000 appreciation if I pay his engineer")?.id, "ROM-010");
  assert.equal(scenarioModule.matchCoachScenario("He sent me a fake Western Union receipt and told me to go to the bank to collect money")?.id, "ROM-012");
});


test("cross-border inheritance, investment, travel, parcel and international payment scams provide complete guidance", () => {
  const ids = Array.from({ length: 13 }, (_, index) => "XBR-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "cross-border");
    assert.equal(scenario.risk, "high");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 4, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("A stranger abroad says I have inherited money from a person I do not know")?.id, "XBR-001");
  assert.equal(scenarioModule.matchCoachScenario("The inheritance agent wants money for tax before releasing my foreign funds")?.id, "XBR-003");
  assert.equal(scenarioModule.matchCoachScenario("My online boyfriend wants me to invest on a trading app he introduced")?.id, "XBR-005");
  assert.equal(scenarioModule.matchCoachScenario("My online partner says he will sponsor my trip abroad but I must pay processing fees")?.id, "XBR-006");
  assert.equal(scenarioModule.matchCoachScenario("A man abroad says he sent me a gift parcel but customs needs money")?.id, "XBR-009");
  assert.equal(scenarioModule.matchCoachScenario("They say an overseas transfer is waiting but I must pay a tax before it enters my account")?.id, "XBR-012");
});


test("professional persona impersonation scenarios provide complete verification and recovery guidance", () => {
  const ids = Array.from({ length: 12 }, (_, index) => "PERS-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "persona-fraud");
    assert.equal(scenario.risk, "high");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 4, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("An online soldier says he is deployed overseas and wants a relationship")?.id, "PERS-001");
  assert.equal(scenarioModule.matchCoachScenario("A UN aid worker abroad says I must pay to receive humanitarian assistance")?.id, "PERS-004");
  assert.equal(scenarioModule.matchCoachScenario("A man on an offshore oil rig says he cannot access his bank account")?.id, "PERS-005");
  assert.equal(scenarioModule.matchCoachScenario("Someone is using a real doctor's photos with a different name online")?.id, "PERS-011");
  assert.equal(scenarioModule.matchCoachScenario("A doctor abroad says he needs money for emergency evacuation from his workplace")?.id, "PERS-012");
});


test("trusted community figure impersonation scenarios provide complete safety guidance", () => {
  const ids = Array.from({ length: 12 }, (_, index) => "COMM-" + String(index + 1).padStart(3, "0"));
  for (const id of ids) {
    const scenario = scenarioModule.COACH_SCENARIOS.find((item) => item.id === id);
    assert.ok(scenario, "missing " + id);
    assert.equal(scenario.category, "community-impersonation");
    assert.equal(scenario.risk, "high");
    for (const field of ["platforms", "phrases", "keywords", "immediateActions", "steps", "ifAffected", "prevention"]) {
      assert.ok(Array.isArray(scenario[field]), id + " " + field + " must be an array");
      assert.ok(scenario[field].length >= 2, id + " " + field + " must contain guidance");
      assert.ok(scenario[field].every((item) => typeof item === "string" && item.trim().length > 0), id + " " + field + " must contain non-empty strings");
    }
    assert.ok(scenario.phrases.length >= 4, id + " needs alternate descriptions");
    assert.ok(typeof scenario.summary === "string" && scenario.summary.trim().length > 0);
    assert.ok(typeof scenario.lesson === "string" && scenario.lesson.trim().length > 0);
    assert.equal(scenarioModule.matchCoachScenario(scenario.phrases[0])?.id, id);
  }
  assert.equal(scenarioModule.matchCoachScenario("Someone using my pastor's photo is asking members to send money privately")?.id, "COMM-001");
  assert.equal(scenarioModule.matchCoachScenario("A person pretending to be our town union chairman is collecting dues")?.id, "COMM-004");
  assert.equal(scenarioModule.matchCoachScenario("Someone is collecting funeral donations using a family's name without permission")?.id, "COMM-005");
  assert.equal(scenarioModule.matchCoachScenario("A fake Telegram moderator says I must verify my account through a link")?.id, "COMM-011");
  assert.equal(scenarioModule.matchCoachScenario("A voice note sounds exactly like our pastor asking for an urgent transfer")?.id, "COMM-012");
});


test("composite signal matching recognises unseen wording from multiple warning signs", () => {
  const soldier = scenarioModule.matchCoachScenarioCandidates(
    "I met a man who says he is deployed with the army and needs me to pay for leave approval",
  );
  assert.equal(soldier[0]?.scenario.id, "PERS-001");
  assert.ok(soldier[0].matchedTerms.length >= 3);
  assert.ok(soldier[0].score >= 10);

  const parcel = scenarioModule.matchCoachScenarioCandidates(
    "A person abroad says a courier is holding a package and I must pay customs before delivery",
  );
  assert.equal(parcel[0]?.scenario.id, "XBR-009");
  assert.ok(parcel[0].matchedTerms.length >= 3);

  const community = scenarioModule.matchCoachScenarioCandidates(
    "Our town union chairman's photo is being used to demand an urgent levy into a new bank account",
  );
  assert.equal(community[0]?.scenario.id, "COMM-004");

  const voice = scenarioModule.matchCoachScenarioCandidates(
    "The audio sounds like our pastor but the speaker is demanding secrecy and an immediate transfer",
  );
  assert.equal(voice[0]?.scenario.id, "COMM-012");

  assert.equal(scenarioModule.matchCoachScenario("hello, how are you?"), null);
  assert.deepEqual(scenarioModule.matchCoachScenarioCandidates("hello, how are you?"), []);
});
