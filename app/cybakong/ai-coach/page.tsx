"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { FormEvent } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import type { SecureAccountCategory } from "@/lib/cybakong/secure-accounts/types";

const SecureAccountsExplorer = dynamic(() => import("@/components/cybakong/SecureAccountsExplorer"), {
  loading: () => <div className="ct-ai-secure-loading" role="status">Opening Secure Accounts…</div>,
});
import {
  ArrowRight, BookOpen, Bot, BrainCircuit, Languages, LifeBuoy,
  MessageCircle, RotateCcw, Send, ShieldAlert, ShieldCheck, Sparkles,
  UserRound, WandSparkles,
} from "lucide-react";

type Capability = "ask" | "threat" | "personal" | "learn" | "incident" | "language";
type Language = "english" | "pidgin" | "yoruba" | "igbo" | "hausa";
type LearningJourneyStage = {
  order: number;
  activity: "review" | "learn" | "assess" | "practise";
  title: string;
  reason: string;
  destination: "/cybakong/dashboard/security/personal" | "/cybakong/academy" | "/cybakong/assessment" | "/cybakong/simulations";
};
type LearningJourney = { status: "available" | "unavailable"; stages: LearningJourneyStage[] };
type CoachResult = {
  title: string;
  summary: string;
  steps: string[];
  lesson: string;
  risk: "low" | "caution" | "high" | "unknown";
  mode: "offline-knowledge";
  language: Language;
  disclaimer: string;
  learningJourney?: LearningJourney;
  lessonRecommendation?: { title: string; reason: string; lessonId: string; moduleSlug: string; href: string } | null;
};

function isCoachResult(value: unknown): value is CoachResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const result = value as Record<string, unknown>;
  const validLanguages: Language[] = ["english", "pidgin", "yoruba", "igbo", "hausa"];
  const validRisks = ["low", "caution", "high", "unknown"];
  return typeof result.title === "string" && result.title.length > 0 && result.title.length <= 120
    && typeof result.summary === "string" && result.summary.length > 0 && result.summary.length <= 1200
    && Array.isArray(result.steps) && result.steps.length > 0 && result.steps.length <= 8
    && result.steps.every((step) => typeof step === "string" && step.length > 0 && step.length <= 500)
    && typeof result.lesson === "string" && result.lesson.length > 0 && result.lesson.length <= 800
    && typeof result.disclaimer === "string" && result.disclaimer.length > 0 && result.disclaimer.length <= 500
    && typeof result.risk === "string" && validRisks.includes(result.risk)
    && result.mode === "offline-knowledge"
    && typeof result.language === "string" && validLanguages.includes(result.language as Language)
    && (result.learningJourney === undefined || isLearningJourney(result.learningJourney))
    && (result.lessonRecommendation === undefined || result.lessonRecommendation === null || isLessonRecommendation(result.lessonRecommendation));
}
function isLessonRecommendation(value: unknown): value is NonNullable<CoachResult["lessonRecommendation"]> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.title === "string" && item.title.length > 0 && item.title.length <= 160
    && typeof item.reason === "string" && item.reason.length > 0 && item.reason.length <= 400
    && typeof item.lessonId === "string" && /^CT-[A-Z0-9-]+$/.test(item.lessonId)
    && typeof item.moduleSlug === "string" && /^[a-z0-9-]+$/.test(item.moduleSlug)
    && typeof item.href === "string"
    && item.href === `/cybakong/academy/${item.moduleSlug}/lessons/${item.lessonId}`;
}
function isLearningJourney(value: unknown): value is LearningJourney {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const journey = value as Record<string, unknown>;
  if (journey.status === "unavailable") return Array.isArray(journey.stages) && journey.stages.length === 0;
  if (journey.status !== "available" || !Array.isArray(journey.stages) || journey.stages.length < 1 || journey.stages.length > 3) return false;
  const destinations = ["/cybakong/dashboard/security/personal", "/cybakong/academy", "/cybakong/assessment", "/cybakong/simulations"];
  const activities = ["review", "learn", "assess", "practise"];
  return journey.stages.every((stage, index) => {
    if (!stage || typeof stage !== "object" || Array.isArray(stage)) return false;
    const item = stage as Record<string, unknown>;
    return item.order === index + 1
      && typeof item.activity === "string" && activities.includes(item.activity)
      && typeof item.title === "string" && item.title.length > 0 && item.title.length <= 120
      && typeof item.reason === "string" && item.reason.length > 0 && item.reason.length <= 400
      && typeof item.destination === "string" && destinations.includes(item.destination);
  });
}

const capabilities: { id: Capability; title: string; description: string; icon: typeof MessageCircle; prompt: string }[] = [
  { id: "ask", title: "Ask CybaKong", description: "Get clear answers to everyday cybersecurity questions.", icon: MessageCircle, prompt: "How can I protect myself from common online scams?" },
  { id: "threat", title: "Scam & Threat Analysis", description: "Understand warning signs in suspicious messages and situations.", icon: ShieldAlert, prompt: "Someone sent me a WhatsApp message promising a cash prize if I pay a fee. What should I check?" },
  { id: "personal", title: "Personal Cybersecurity Coach", description: "Build safer habits for your phone, accounts and money.", icon: UserRound, prompt: "Help me improve my everyday phone and account security." },
  { id: "learn", title: "Learn with CybaKong", description: "Practise practical safety lessons and knowledge checks.", icon: BookOpen, prompt: "Teach me how to recognise phishing messages." },
  { id: "incident", title: "Incident Response Guide", description: "Know what to do after a suspicious click, exposed code or payment.", icon: LifeBuoy, prompt: "I clicked a suspicious link. What should I do now?" },
  { id: "language", title: "African Language Companion", description: "Get cybersecurity guidance in accessible local language.", icon: Languages, prompt: "Explain how to avoid WhatsApp scams in simple language." },
];

type CoachResource = { title: string; description: string; href: string };

const resourcesByCapability: Record<Capability, CoachResource[]> = {
  ask: [
    { title: "Learning Academy", description: "Build foundational digital-safety knowledge.", href: "/cybakong/academy" },
    { title: "Learning Assessment", description: "Check what you have understood.", href: "/cybakong/assessment" },
  ],
  threat: [
    { title: "Scam Analyzer", description: "Open the existing Tools menu and choose the tool you need.", href: "#open-cybakong-tools" },
    { title: "Safety tools", description: "Open the existing Tools menu to choose from CybaKong's protection tools.", href: "#open-cybakong-tools" },
  ],
  personal: [
    { title: "Personal Security Clinic", description: "Review your personal security habits and improvement areas.", href: "/cybakong/dashboard/security/personal" },
    { title: "Simulation Lab", description: "Practise responding to realistic digital-safety scenarios.", href: "/cybakong/simulations" },
    { title: "Secure Accounts", description: "Choose a service and follow practical, expandable protection steps.", href: "#cybakong-secure-accounts" },
  ],
  learn: [
    { title: "Learning Academy", description: "Continue with structured cybersecurity lessons.", href: "/cybakong/academy" },
    { title: "Learning Assessment", description: "Test your knowledge with an assessment.", href: "/cybakong/assessment" },
  ],
  incident: [
    { title: "Security Clinic", description: "Review relevant security practices and recommendations.", href: "/cybakong/dashboard/security/personal" },
    { title: "Scam Analyzer", description: "Open the existing Tools menu and choose the tool you need.", href: "#open-cybakong-tools" },
  ],
  language: [
    { title: "Learning Academy", description: "Explore practical lessons in the existing learning programme.", href: "/cybakong/academy" },
    { title: "Simulation Lab", description: "Practise recognising risks in guided scenarios.", href: "/cybakong/simulations" },
  ],
};

const languageOptions: { value: Language; label: string; available: boolean }[] = [
  { value: "english", label: "English", available: true },
  { value: "pidgin", label: "Nigerian Pidgin · basic", available: true },
  { value: "yoruba", label: "Yorùbá · coming soon", available: false },
  { value: "igbo", label: "Igbo · coming soon", available: false },
  { value: "hausa", label: "Hausa · coming soon", available: false },
];

export default function CybaKongAiCoachPage() {
  const [capability, setCapability] = useState<Capability>("ask");
  const [language, setLanguage] = useState<Language>("english");
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState<CoachResult | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [secureAccountCategories, setSecureAccountCategories] = useState<SecureAccountCategory[] | null>(null);
  const [secureAccountsLoadError, setSecureAccountsLoadError] = useState(false);
  const [openToolsMenu, setOpenToolsMenu] = useState(false);
  const composerRef = useRef<HTMLFormElement | null>(null);
  const responseRegionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (capability !== "personal" || secureAccountCategories || secureAccountsLoadError) return;
    let cancelled = false;
    import("@/lib/cybakong/secure-accounts")
      .then((module) => {
        if (!cancelled) setSecureAccountCategories(module.secureAccountCategories);
      })
      .catch(() => {
        if (!cancelled) setSecureAccountsLoadError(true);
      });
    return () => { cancelled = true; };
  }, [capability, secureAccountCategories, secureAccountsLoadError]);

  useEffect(() => {
    if (!sending && !result && !error) return;
    responseRegionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [sending, result, error]);

  function chooseCapability(item: (typeof capabilities)[number]) {
    setCapability(item.id);
    setResult(null);
    setError("");
    setDraft(item.prompt);
    window.setTimeout(() => composerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  async function submit(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const message = (preset ?? draft).trim();
    if (message.length < 3 || sending) return;
    setSending(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/cybakong/ai/coach", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ capability, language, message }),
      });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message = data && typeof data === "object" && "error" in data && typeof data.error === "string"
          ? data.error
          : `The Coach could not respond (HTTP ${response.status}).`;
        throw new Error(message);
      }
      if (!data || typeof data !== "object" || !("result" in data) || !isCoachResult(data.result)) {
        throw new Error("CybaKong returned an unexpected response. Please try again.");
      }
      setResult(data.result);
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The Coach could not complete that request.");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    if (sending) return;
    setDraft("");
    setResult(null);
    setError("");
  }

  const selected = capabilities.find((item) => item.id === capability)!;

  return (
    <main className="ct-dashboard-app ct-ai-coach-app">
      <CyberTrustNavigation openToolsOnMount={openToolsMenu} />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-ai-breadcrumb"><Link href="/cybakong/dashboard">Command Centre</Link><span>/</span><strong>AI Coach</strong></div>
        </header>
        <div className="ct-ai-content">
          <div className="ct-ai-shell">
            <div className="ct-ai-heading">
              <div>
                <span className="ct-ai-eyebrow"><Sparkles size={14}/> CYBAKONG INTELLIGENCE</span>
                <h1>Your Cybersecurity Companion</h1>
                <p>Six connected ways to understand threats, build safer habits and know what to do next.</p>
              </div>
              <span className="ct-ai-mode"><ShieldCheck size={14}/> Free knowledge mode</span>
            </div>

            <section className="ct-ai-capabilities" aria-label="Choose a Coach capability">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.id} type="button" className={capability === item.id ? "ct-ai-capability is-active" : "ct-ai-capability"} onClick={() => chooseCapability(item)}>
                    <span className="ct-ai-capability-icon"><Icon size={20}/></span>
                    <span className="ct-ai-capability-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
                    <ArrowRight size={16} className="ct-ai-capability-arrow"/>
                  </button>
                );
              })}
            </section>

            <div className="ct-ai-workspace">
              <section className="ct-ai-main-panel">
                <div className="ct-ai-panel-heading">
                  <span className="ct-ai-orb"><Bot size={25}/></span>
                  <div><span className="ct-ai-eyebrow">YOUR COACH</span><h2>{selected.title}</h2><p>{selected.description}</p></div>
                  <button className="ct-ai-reset" type="button" onClick={reset} disabled={sending} aria-label="Clear response"><RotateCcw size={16}/></button>
                </div>
                <form ref={composerRef} className="ct-ai-composer" style={{ scrollMarginTop: "104px" }} onSubmit={(event) => submit(event)}>
                  <label htmlFor="ct-ai-message">What would you like help with?</label>
                  <textarea id="ct-ai-message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Describe what happened or ask a question…" rows={3} maxLength={3000} disabled={sending}/>
                  <div className="ct-ai-composer-foot">
                    <span>{draft.length}/3000 · Never share passwords, OTPs or PINs</span>
                    <button type="submit" disabled={draft.trim().length < 3 || sending}>{sending ? "Checking…" : "Get guidance"} <Send size={16}/></button>
                  </div>
                </form>

                <div ref={responseRegionRef} style={{ scrollMarginTop: "104px" }}>
                {error && <div className="ct-ai-error" role="alert">{error}</div>}
                {sending && <div className="ct-ai-loading"><span/><span/><span/> Preparing guidance from CybaKong's offline knowledge…</div>}
                {result && (
                  <article className="ct-ai-result" aria-live="polite">
                    <div className="ct-ai-result-top">
                      <div><span className="ct-ai-eyebrow">CYBAKONG GUIDANCE</span><h3>{result.title}</h3></div>
                      <span className={`ct-ai-risk risk-${result.risk}`}>{result.risk === "high" ? "High caution" : result.risk === "caution" ? "Be cautious" : result.risk === "low" ? "Lower concern" : "Needs more detail"}</span>
                    </div>
                    <p className="ct-ai-summary">{result.summary}</p>
                    <h4>What to do next</h4>
                    <ol>{result.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                    <div className="ct-ai-lesson"><strong>Remember</strong><p>{result.lesson}</p></div>
                    <p className="ct-ai-disclaimer">{result.disclaimer}</p>
                    {result.lessonRecommendation && (
                      <section className="ct-ai-resources" aria-label="Recommended Academy lesson">
                        <h4>Continue learning this exact topic</h4>
                        <p>{result.lessonRecommendation.reason}</p>
                        <div className="ct-ai-resource-list">
                          <Link href={result.lessonRecommendation.href} className="ct-ai-resource-link">
                            <span><strong>{result.lessonRecommendation.title}</strong><small>Open lesson · {result.lessonRecommendation.lessonId}</small></span>
                            <ArrowRight size={15}/>
                          </Link>
                        </div>
                      </section>
                    )}
                    {result.learningJourney?.status === "available" && result.learningJourney.stages.length > 0 && (
                      <section className="ct-ai-resources" aria-label="Your suggested learning journey">
                        <h4>Your suggested learning journey</h4>
                        <p>Based on your available CybaKong learning progress. These suggestions do not replace urgent safety steps.</p>
                        <div className="ct-ai-resource-list">
                          {result.learningJourney.stages.map((stage) => (
                            <Link href={stage.destination} key={stage.order} className="ct-ai-resource-link">
                              <span><strong>{stage.order}. {stage.title}</strong><small>{stage.reason}</small></span>
                              <ArrowRight size={15}/>
                            </Link>
                          ))}
                        </div>
                      </section>
                    )}
                    <section className="ct-ai-resources" aria-label="Related CybaKong resources">
                      <h4>Continue with CybaKong</h4>
                      <p>These existing tools and learning areas can help you take the next step. The Coach has not run them or checked your account.</p>
                      <div className="ct-ai-resource-list">
                        {resourcesByCapability[capability].map((resource) => (
                          <Link
                            href={resource.href}
                            key={resource.title}
                            className="ct-ai-resource-link"
                            onClick={(event) => {
                              if (resource.href !== "#open-cybakong-tools") return;
                              event.preventDefault();
                              setOpenToolsMenu(true);
                            }}
                          >
                            <span><strong>{resource.title}</strong><small>{resource.description}</small></span>
                            <ArrowRight size={15}/>
                          </Link>
                        ))}
                      </div>
                    </section>
                    <span className="ct-ai-source-note"><ShieldCheck size={13}/> Offline CybaKong knowledge · No OpenAI request or paid API usage</span>
                  </article>
                )}
                {!result && !error && !sending && (
                  <div className="ct-ai-starter">
                    <WandSparkles size={18}/><div><strong>Start with a guided question</strong><p>{selected.prompt}</p></div>
                    <button type="button" onClick={() => submit(undefined, selected.prompt)}><ArrowRight size={16}/></button>
                  </div>
                )}
                </div>
              </section>

              <aside className="ct-ai-side-panel">
                <div className="ct-ai-side-card"><span className="ct-ai-side-icon"><BrainCircuit size={20}/></span><strong>CybaKong Knowledge Engine</strong><p>Uses built-in safety guidance and practical scam patterns. It works without paid AI calls.</p></div>
                <div className="ct-ai-side-card"><span className="ct-ai-side-icon"><Languages size={20}/></span><strong>Language</strong><select value={language} onChange={(event) => setLanguage(event.target.value as Language)}>{languageOptions.map((option) => <option key={option.value} value={option.value} disabled={!option.available}>{option.label}</option>)}</select><p>Pidgin support is an initial basic adaptation. Yoruba, Igbo and Hausa need fuller translation and review before release.</p></div>
                <div className="ct-ai-preview-note"><strong>Development mode</strong><p>This first version uses curated rules and guidance, not a live AI model. It does not inspect links, messages, accounts or devices automatically.</p></div>
              </aside>
            </div>
            {capability === "personal" && (
              <section id="cybakong-secure-accounts" className="ct-ai-secure-accounts">
                {secureAccountsLoadError ? (
                  <div className="ct-ai-secure-loading" role="alert">
                    Secure Accounts could not load. Please try again.
                    <button type="button" onClick={() => setSecureAccountsLoadError(false)}>Retry</button>
                  </div>
                ) : secureAccountCategories ? (
                  <SecureAccountsExplorer categories={secureAccountCategories} />
                ) : (
                  <div className="ct-ai-secure-loading" role="status">Loading account protection guides…</div>
                )}
              </section>
            )}
            <p className="ct-ai-footer-note">CybaKong guidance is educational and may not identify every threat. For suspected financial fraud, contact your bank through its official channel immediately.</p>
          </div>
        </div>
      </section>

    </main>
  );
}
