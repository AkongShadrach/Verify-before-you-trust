"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import ScenarioDraftPreview from "@/components/pi/simulations/ScenarioDraftPreview";
import { CYBERTRUST_STARTER_SCENARIOS } from "@/lib/cybertrust-simulations/starter-scenarios";

function simulationApiBase() {
  if (typeof window === "undefined") return "/api/pi";
  const host = window.location.hostname.toLowerCase();
  const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
  const isPiHost = host === "pi.verifybeforeyoutrust.com" || host === "verify-before-you-trust-pi.vercel.app" || Boolean(configuredPiHost && host === configuredPiHost);
  return isPiHost ? "/api/pi" : "/api/cybakong";
}

function simulationRouteBase() {
  if (typeof window === "undefined") return "/pi/dashboard/simulations";
  const host = window.location.hostname.toLowerCase();
  const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
  const isPiHost = host === "pi.verifybeforeyoutrust.com" ||
    host === "verify-before-you-trust-pi.vercel.app" ||
    Boolean(configuredPiHost && host === configuredPiHost);
  return isPiHost ? "/pi/dashboard/simulations" : "/cybakong/simulations";
}

const categories = [
  { id: "all", label: "All simulations" },
  { id: "account-security-and-hijacking", label: "Account security" },
  { id: "scam-detection-and-fraud-prevention", label: "Scams and fraud" },
  { id: "phone-device-and-application-security", label: "Phone and app safety" },
  { id: "social-media-and-privacy", label: "Social media and privacy" },
  { id: "banking-payments-and-pos-safety", label: "Banking and POS" },
  { id: "crypto-wallet-and-pi-network-safety", label: "Crypto and Pi Network" },
  { id: "social-engineering", label: "Social engineering" },
  { id: "business-protection", label: "Business protection" },
  { id: "identity-protection", label: "Identity protection" },
  { id: "evidence-preservation", label: "Evidence preservation" },
];

export default function CyberTrustSimulationCentrePage() {
  const router = useRouter();
  const params = useParams<{ scenarioSlug?: string }>();
  const routeScenarioSlug = typeof params?.scenarioSlug === "string" ? params.scenarioSlug : null;
  const [routeCategory, setRouteCategory] = useState<string | null>(null);
  const [category, setCategory] = useState("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrollToLibrary, setScrollToLibrary] = useState(false);
  const [completedScenarioIds, setCompletedScenarioIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setRouteCategory(new URLSearchParams(window.location.search).get("category"));
  }, [routeScenarioSlug]);
  const scenarioLibraryRef = useRef<HTMLDivElement | null>(null);
  const categoryRowRef = useRef<HTMLDivElement | null>(null);
  const returningToLibraryRef = useRef(false);
  const returnCategoryRef = useRef<string | null>(null);
  const restoredRouteCategoryRef = useRef<string | null>(null);
  const learnerPreviewRef = useRef<HTMLDivElement | null>(null);
  const visible = useMemo(
    () => CYBERTRUST_STARTER_SCENARIOS.filter((scenario) => {
      // Keep the canonical SIM-swap scenario in Identity Protection only.
      if (scenario.slug === "sim-swap-sudden-network-loss") {
        return category === "identity-protection";
      }
      // This older duplicate draft remains in the master source but is not learner-facing.
      if (scenario.slug === "your-phone-suddenly-loses-mobile-service") return false;
      // Evidence-preservation scenario is restricted to its owning domain.
      if (scenario.slug === "preserve-evidence-after-online-scam") {
        return category === "evidence-preservation";
      }
      return category === "all" || scenario.categoryId === category;
    }),
    [category],
  );
  // Resolve the selected scenario from the full canonical library so a
  // direct URL or browser refresh can reopen it even for category-restricted items.
  const scenarioKey = (scenario: (typeof CYBERTRUST_STARTER_SCENARIOS)[number]) => scenario.id || scenario.slug;
  const active = CYBERTRUST_STARTER_SCENARIOS.find((scenario) => scenarioKey(scenario) === activeId) ?? null;
  const activeIndex = active ? visible.findIndex((scenario) => scenarioKey(scenario) === scenarioKey(active)) : -1;
  const nextScenario = activeIndex >= 0 ? (visible[activeIndex + 1] ?? null) : null;

  // Pull the learner's completed scenario IDs once for the library badges.
  // Attempts are not treated as completions; only server-confirmed completed rows count.
  useEffect(() => {
    let cancelled = false;
    void fetch(`${simulationApiBase()}/simulations/attempts?limit=500`, {
      credentials: "same-origin",
      cache: "no-store",
    }).then(async (response) => {
      if (!response.ok) return;
      const history = await response.json();
      const ids = new Set<string>(
        (Array.isArray(history.attempts) ? history.attempts : [])
          .filter((attempt: { status?: string }) => attempt.status === "completed")
          .flatMap((attempt: { scenario_id?: string; scenario_slug?: string }) =>
            [attempt.scenario_id, attempt.scenario_slug].filter((value): value is string => typeof value === "string"),
          ),
      );
      if (!cancelled) setCompletedScenarioIds(ids);
    }).catch(() => {
      // Library remains usable if history is temporarily unavailable.
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!routeScenarioSlug) {
      setActiveId(null);
      if (categories.some((item) => item.id === routeCategory)) setCategory(routeCategory!);
      return;
    }
    const scenario = CYBERTRUST_STARTER_SCENARIOS.find(
      (item) => item.slug === routeScenarioSlug || item.id === routeScenarioSlug,
    );
    if (!scenario) {
      setActiveId(null);
      return;
    }
    const requestedCategory = categories.some((item) => item.id === routeCategory) ? routeCategory! : (scenario.categoryId ?? "all");
    setCategory(requestedCategory);
    setActiveId(scenario.id || scenario.slug);
  }, [routeScenarioSlug, routeCategory]);

  function openScenario(scenarioId: string | null) {
    if (!scenarioId) return;
    const scenario = CYBERTRUST_STARTER_SCENARIOS.find(
      (item) => (item.id || item.slug) === scenarioId || item.slug === scenarioId,
    );
    if (!scenario) return;
    router.push(simulationRouteBase() + "/" + encodeURIComponent(scenario.slug) + "?category=" + encodeURIComponent(category));
  }

  function closeScenario() {
    // Capture the learner's actual in-page filter before leaving the scenario.
    // This is the source of truth on return; route query state can update later.
    returnCategoryRef.current = category;
    returningToLibraryRef.current = true;
    router.push(simulationRouteBase() + "?category=" + encodeURIComponent(category));
  }

  // Restore the selected domain from the URL, not component refs: Next.js may
  // remount this page when returning from a scenario, which resets all refs.
  // Explicitly set scrollLeft on the horizontal rail to avoid nested
  // scrollIntoView behaviour being intercepted by the page/dashboard scroller.
  useEffect(() => {
    // Entering a scenario starts a new return cycle. On the way back, restore
    // the URL's domain once; do not keep enforcing it after learner interaction.
    if (routeScenarioSlug) {
      restoredRouteCategoryRef.current = null;
      return;
    }
    if (active || !categories.some((item) => item.id === routeCategory)) return;

    const restoredCategory = routeCategory!;
    if (restoredRouteCategoryRef.current === restoredCategory) return;

    if (restoredCategory !== category) {
      setCategory(restoredCategory);
      return;
    }

    // Mark this return as handled before scheduling scroll work. A subsequent
    // category selection must never be reset to the old query-string value.
    restoredRouteCategoryRef.current = restoredCategory;

    let cancelled = false;
    let frameA = 0;
    let frameB = 0;
    let frameC = 0;
    let attempts = 0;

    const restoreDomainPosition = () => {
      if (cancelled) return;
      const row = categoryRowRef.current;
      const selected = row?.querySelector<HTMLButtonElement>(`button[data-category-id="${restoredCategory}"]`);
      if (!row || !selected || row.clientWidth === 0) {
        if (attempts++ < 30) frameA = requestAnimationFrame(restoreDomainPosition);
        return;
      }

      row.scrollIntoView({ behavior: "auto", block: "center" });

      const alignSelectedChip = (behavior: ScrollBehavior) => {
        if (cancelled) return;
        const rowRect = row.getBoundingClientRect();
        const chipRect = selected.getBoundingClientRect();
        const chipLeftInRail = chipRect.left - rowRect.left + row.scrollLeft;
        const desiredLeft = chipLeftInRail - (row.clientWidth - selected.clientWidth) / 2;
        const maxLeft = Math.max(0, row.scrollWidth - row.clientWidth);
        const targetLeft = Math.max(0, Math.min(desiredLeft, maxLeft));
        row.scrollTo({ left: targetLeft, behavior });
        row.scrollLeft = targetLeft;
      };

      alignSelectedChip("auto");
      frameB = requestAnimationFrame(() => {
        alignSelectedChip("auto");
        frameC = requestAnimationFrame(() => alignSelectedChip("smooth"));
      });
    };

    frameA = requestAnimationFrame(restoreDomainPosition);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frameA);
      cancelAnimationFrame(frameB);
      cancelAnimationFrame(frameC);
    };
  }, [active, category, routeCategory, routeScenarioSlug]);

  useEffect(() => {
    if (!scrollToLibrary) return;
    const frame = requestAnimationFrame(() => {
      scenarioLibraryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setScrollToLibrary(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [category, scrollToLibrary]);

  // Opening any scenario must begin at the learner preview card, regardless
  // of the library card's previous scroll position or browser restoration.
  useEffect(() => {
    if (!active) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        learnerPreviewRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [activeId, active?.id]);

  function chooseCategory(value: string) {
    setCategory(value);
    setActiveId(null);
    setScrollToLibrary(true);
  }

  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Simulation Lab</strong></div>
          <span className="ct-sim-topbar-tag"><ShieldCheck size={15}/> CYBAKONG PRACTICE</span>
        </header>
        <div className="ct-dashboard-content ct-sim-centre">
          {active ? (
            <>
              <button className="ct-sim-back" type="button" onClick={closeScenario}><ArrowLeft size={16}/> Back to simulations</button>
              <div className="ct-sim-play-heading">
                <span className="ct-eyebrow">INTERACTIVE SCENARIO</span>
                <h1>{active.title}</h1>
                <p>{active.scenarioBrief}</p>
              </div>
              <div ref={learnerPreviewRef} style={{ scrollMarginTop: "104px" }}>
                <ScenarioDraftPreview
                  key={scenarioKey(active)}
                  draft={active}
                  categoryLabel={categories.find((item) => item.id === active.categoryId)?.label ?? "Cybersecurity"}
                  nextScenarioTitle={nextScenario?.title ?? null}
                  onNextScenario={nextScenario ? () => openScenario(scenarioKey(nextScenario)) : undefined}
                  onReturnToLab={closeScenario}
                />
              </div>
              <p className="ct-sim-disclaimer">Training simulation only. Do not enter real passwords, verification codes, bank details, identity numbers or crypto recovery phrases.</p>
            </>
          ) : (
            <>
              <section className="ct-sim-centre-hero">
                <div>
                  <span className="ct-eyebrow"><Sparkles size={13}/> PRACTISE BEFORE IT HAPPENS</span>
                  <h1>CybaKong <span>Simulation Lab</span></h1>
                  <p>Make decisions in realistic situations inspired by the scams, account attacks and digital risks people face every day. Learn from each path before you meet the real thing.</p>
                </div>
                <div className="ct-sim-hero-stat"><strong>{CYBERTRUST_STARTER_SCENARIOS.length.toString().padStart(2, "0")}</strong><span>STARTER SIMULATIONS</span><small>More scenarios will be added in stages.</small></div>
              </section>
              <div ref={categoryRowRef} className="ct-sim-category-row" role="group" aria-label="Filter simulations">
                {categories.map((item) => <button key={item.id} data-category-id={item.id} type="button" className={category === item.id ? "active" : ""} onClick={() => chooseCategory(item.id)}>{item.label}</button>)}
              </div>
              <div ref={scenarioLibraryRef} className="ct-sim-library-heading" style={{ scrollMarginTop: "104px" }}>
                <div><span className="ct-eyebrow">SCENARIO LIBRARY</span><h2>Choose a situation to practise</h2></div>
                <span>{visible.length} available</span>
              </div>
              <div className="ct-sim-card-grid">
                {visible.map((scenario, index) => (
                  <article className="ct-sim-library-card" key={scenarioKey(scenario)}>
                    <div className="ct-sim-card-top"><span>SCENARIO {String(index + 1).padStart(2, "0")}</span><span className={"ct-sim-difficulty " + scenario.difficulty}>{scenario.difficulty}</span></div>
                    <h3>{scenario.title}</h3>
                    <p>{scenario.summary}</p>
                    <div className="ct-sim-card-meta"><span><Clock3 size={14}/>{scenario.estimatedMinutes} min</span><span>{scenario.stages.filter((stage) => stage.type === "decision").length} decision points</span></div>
                    <div className={"ct-sim-card-completion" + (completedScenarioIds.has(scenario.id || scenario.slug) || completedScenarioIds.has(scenario.slug) ? " is-completed" : "")}>
                      {completedScenarioIds.has(scenario.id || scenario.slug) || completedScenarioIds.has(scenario.slug) ? (
                        <><BadgeCheck size={15}/> COMPLETED</>
                      ) : (
                        <><span className="ct-sim-card-completion-dot"/> NOT COMPLETED</>
                      )}
                    </div>
                    <button type="button" onClick={() => openScenario(scenarioKey(scenario))}>
                      {completedScenarioIds.has(scenario.id || scenario.slug) || completedScenarioIds.has(scenario.slug) ? "Replay simulation" : "Start simulation"} <ArrowRight size={16}/>
                    </button>
                  </article>
                ))}
              </div>
              <div className="ct-sim-safety-note"><ShieldCheck size={19}/><p><strong>Safe practice environment</strong><br/>All scenarios use fictional people and situations. Never submit real credentials, OTPs, private keys or personal documents.</p></div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
