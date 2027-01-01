"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bitcoin, Building2, ChevronDown, ChevronRight, Cloud, KeyRound, Landmark, Mail, MessageCircle, Search, ShieldCheck, Smartphone, Users, Wallet, WalletCards, type LucideIcon } from "lucide-react";
import type { SecureAccountCategory, SecureAccountService } from "@/lib/cybakong/secure-accounts/types";

type Props = {
  categories: SecureAccountCategory[];
  onTopicCompleted?: (topicId: string, completed: boolean) => void;
  completedTopicIds?: string[];
};

type ProgressSession = "loading" | "ready" | "unavailable";

const categoryIcons: Record<string, LucideIcon> = {
  financial: WalletCards,
  email: Mail,
  "social-media": Users,
  "phone-devices": Smartphone,
  messaging: MessageCircle,
  "crypto-exchanges": Bitcoin,
  "self-custody-wallets": Wallet,
  "password-managers": KeyRound,
  "cloud-storage": Cloud,
};

const serviceIcons: Record<string, LucideIcon> = {
  opay: Wallet,
  kuda: Landmark,
  palmpay: WalletCards,
  moniepoint: Building2,
  google: Mail,
  outlook: Mail,
  yahoo: Mail,
  proton: Mail,
  whatsapp: MessageCircle,
  binance: Bitcoin,
  metamask: Wallet,
  bitwarden: KeyRound,
};
const brandLogos: Record<string, { src: string; alt: string }> = {
  opay: { src: "https://gstatic.opayweb.com/website-ng/img/opay-logo.684aa98.svg", alt: "OPay logo" },
  moniepoint: { src: "https://moniepoint.com/icon.svg", alt: "Moniepoint logo" },
  google: { src: "https://cdn.simpleicons.org/google", alt: "Google logo" },
  outlook: { src: "https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/microsoftoutlook.svg", alt: "Outlook logo" },
  yahoo: { src: "https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/yahoo.svg", alt: "Yahoo logo" },
  whatsapp: { src: "https://cdn.simpleicons.org/whatsapp", alt: "WhatsApp logo" },
  binance: { src: "https://cdn.simpleicons.org/binance", alt: "Binance logo" },
  metamask: { src: "https://cdn.simpleicons.org/metamask", alt: "MetaMask logo" },
  bitwarden: { src: "https://cdn.simpleicons.org/bitwarden", alt: "Bitwarden logo" },
  facebook: { src: "https://cdn.simpleicons.org/facebook", alt: "Facebook logo" },
  instagram: { src: "https://cdn.simpleicons.org/instagram", alt: "Instagram logo" },
  linkedin: { src: "https://cdn.simpleicons.org/linkedin", alt: "LinkedIn logo" },
  tiktok: { src: "https://cdn.simpleicons.org/tiktok", alt: "TikTok logo" },
  x: { src: "https://cdn.simpleicons.org/x", alt: "X logo" },
  telegram: { src: "https://cdn.simpleicons.org/telegram", alt: "Telegram logo" },
  signal: { src: "https://cdn.simpleicons.org/signal", alt: "Signal logo" },
  coinbase: { src: "https://cdn.simpleicons.org/coinbase", alt: "Coinbase logo" },
  okx: { src: "https://cdn.simpleicons.org/okx", alt: "OKX logo" },
  bitget: { src: "https://cdn.simpleicons.org/bitget", alt: "Bitget logo" },
  mexc: { src: "https://cdn.simpleicons.org/mexc", alt: "MEXC logo" },
  gate: { src: "https://cdn.simpleicons.org/gateio", alt: "Gate.io logo" },
  bybit: { src: "https://cdn.simpleicons.org/bybit", alt: "Bybit logo" },
  apple: { src: "https://cdn.simpleicons.org/apple", alt: "Apple logo" },
  samsung: { src: "https://cdn.simpleicons.org/samsung", alt: "Samsung logo" },
  paypal: { src: "https://cdn.simpleicons.org/paypal", alt: "PayPal logo" },
  wise: { src: "https://cdn.simpleicons.org/wise", alt: "Wise logo" },
  payoneer: { src: "https://cdn.simpleicons.org/payoneer", alt: "Payoneer logo" },
  paystack: { src: "https://cdn.simpleicons.org/paystack", alt: "Paystack logo" },
  remitly: { src: "https://cdn.simpleicons.org/remitly", alt: "Remitly logo" },
  "chipper-cash": { src: "https://cdn.simpleicons.org/chippercash", alt: "Chipper Cash logo" },
  kuda: { src: "https://cdn.simpleicons.org/kuda", alt: "Kuda logo" },
  carbon: { src: "https://cdn.simpleicons.org/carbon", alt: "Carbon logo" },
  proton: { src: "https://cdn.simpleicons.org/proton", alt: "Proton logo" },
  "trust-wallet": { src: "https://cdn.simpleicons.org/trustwallet", alt: "Trust Wallet logo" },
  phantom: { src: "https://cdn.simpleicons.org/phantom", alt: "Phantom logo" },
  "binance-wallet": { src: "https://cdn.simpleicons.org/binance", alt: "Binance Wallet logo" },
  "bitget-wallet": { src: "https://cdn.simpleicons.org/bitget", alt: "Bitget Wallet logo" },
  "okx-wallet": { src: "https://cdn.simpleicons.org/okx", alt: "OKX Wallet logo" },
  "1password": { src: "https://cdn.simpleicons.org/1password", alt: "1Password logo" },
  "proton-pass": { src: "https://cdn.simpleicons.org/proton", alt: "Proton Pass logo" },
  "google-drive": { src: "https://cdn.simpleicons.org/googledrive", alt: "Google Drive logo" },
  icloud: { src: "https://cdn.simpleicons.org/icloud", alt: "iCloud logo" },
  onedrive: { src: "https://cdn.simpleicons.org/microsoftonedrive", alt: "OneDrive logo" },
  dropbox: { src: "https://cdn.simpleicons.org/dropbox", alt: "Dropbox logo" },
};

function ServiceMark({ id, fallback: Fallback }: { id: string; fallback: LucideIcon }) {
  const [failed, setFailed] = useState(false);
  const logo = brandLogos[id];
  if (logo) {
    if (!failed) {
      return <img className="ct-sa-brand-logo" src={logo.src} alt={logo.alt} loading="lazy" onError={() => setFailed(true)} />;
    }
    return <Fallback className="ct-sa-item-icon" size={19} aria-hidden="true" />;
  }
  if (Fallback === ShieldCheck) {
    const initial = id.replace(/[^a-z0-9]/gi, "").charAt(0).toUpperCase() || "?";
    return <span className="ct-sa-brand-initial" aria-hidden="true">{initial}</span>;
  }
  return <Fallback className="ct-sa-item-icon" size={19} aria-hidden="true" />;
}

const PROGRESS_KEY_PREFIX = "cybakong:secure-accounts:v1:";

export default function SecureAccountsExplorer({
  categories,
  onTopicCompleted,
}: Props) {
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [serviceId, setServiceId] = useState("");
  const [search, setSearch] = useState("");
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>([]);
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [progressUid, setProgressUid] = useState<string | null>(null);
  const [progressSession, setProgressSession] = useState<ProgressSession>("loading");
  const servicesStageRef = useRef<HTMLDivElement | null>(null);
  const guideStageRef = useRef<HTMLDivElement | null>(null);
  const completionCloseTimerRef = useRef<number | null>(null);

  const category = categories.find((item) => item.id === categoryId) ?? categories[0];
  const services = category?.services ?? [];
  const service: SecureAccountService | undefined =
    services.find((item) => item.id === serviceId) ?? services[0];

  const visibleTopics = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return service?.topics ?? [];
    return (service?.topics ?? []).filter((topic) =>
      [topic.title, topic.summary].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search, service]);

  const knownTopicIds = useMemo(
    () => new Set(categories.flatMap((item) => item.services.flatMap((entry) => entry.topics.map((topic) => topic.id)))),
    [categories],
  );

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const response = await fetch("/api/cybakong/session", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!response.ok) {
          if (active) setProgressSession("unavailable");
          return;
        }

        const data: unknown = await response.json();
        const user = data && typeof data === "object" && "user" in data
          ? (data as { user?: { uid?: unknown } }).user
          : undefined;
        const uid = user?.uid;
        if (typeof uid !== "string" || !uid.startsWith("public:") || uid.length > 100) {
          if (active) setProgressSession("unavailable");
          return;
        }

        let saved: string[] = [];
        try {
          const raw = window.localStorage.getItem(PROGRESS_KEY_PREFIX + uid);
          const parsed: unknown = raw ? JSON.parse(raw) : [];
          if (Array.isArray(parsed)) {
            saved = parsed.filter((value): value is string =>
              typeof value === "string" && knownTopicIds.has(value),
            );
          }
        } catch {
          // Storage may be unavailable; this session can still track progress in memory.
        }

        if (active) {
          setProgressUid(uid);
          setCompletedTopicIds([...new Set(saved)]);
          setProgressSession("ready");
        }
      } catch {
        if (active) setProgressSession("unavailable");
      }
    }

    void loadProgress();
    return () => {
      active = false;
    };
  }, [knownTopicIds]);

  useEffect(() => {
    return () => {
      if (completionCloseTimerRef.current !== null) {
        window.clearTimeout(completionCloseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (progressSession !== "ready" || !progressUid) return;
    try {
      window.localStorage.setItem(
        PROGRESS_KEY_PREFIX + progressUid,
        JSON.stringify(completedTopicIds.filter((id) => knownTopicIds.has(id))),
      );
    } catch {
      // Keep progress usable in memory if browser storage is blocked or full.
    }
  }, [completedTopicIds, knownTopicIds, progressSession, progressUid]);

  function chooseCategory(nextId: string) {
    setCategoryId(nextId);
    setServiceId("");
    setSearch("");
    setExpandedTopicIds([]);
    window.setTimeout(() => servicesStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  function chooseService(nextId: string) {
    setServiceId(nextId);
    setSearch("");
    setExpandedTopicIds([]);
    window.setTimeout(() => guideStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  function toggleTopic(topicId: string) {
    setExpandedTopicIds((current) =>
      current.includes(topicId)
        ? current.filter((id) => id !== topicId)
        : [...current, topicId],
    );
  }

  function markTopicCompleted(topicId: string, completed: boolean) {
    setCompletedTopicIds((current) =>
      completed
        ? (current.includes(topicId) ? current : [...current, topicId])
        : current.filter((id) => id !== topicId),
    );
    onTopicCompleted?.(topicId, completed);
  }

  if (!categories.length) {
    return <div className="ct-sa-empty">Secure Account guides are being prepared.</div>;
  }

  return (
    <section className="ct-sa-explorer" aria-label="Secure Accounts guide library">
      <style>{styles}</style>
      <header className="ct-sa-intro">
        <span className="ct-sa-eyebrow"><ShieldCheck size={14} /> PERSONAL CYBERSECURITY COACH</span>
        <h2>Secure my accounts</h2>
        <p>Choose an account, follow the practical steps, then verify the protection is active.</p>
        <p className="ct-sa-storage-status" role="status">
          {progressSession === "loading"
            ? "Checking your CybaKong account before loading your learning progress…"
            : progressSession === "ready"
              ? "Your reviewed topics are saved on this device for your signed-in CybaKong account."
              : "Sign in to your CybaKong account to save reviewed topics. You can still read every guide."}
        </p>
      </header>

      <div className="ct-sa-stage">
        <div className="ct-sa-stage-heading">
          <span>01</span>
          <div><strong>Choose a category</strong><small>Start with accounts that protect your money, identity and access.</small></div>
        </div>
        <div className="ct-sa-category-list">
          {categories.map((item) => (
            <button key={item.id} type="button"
              className={item.id === category?.id ? "ct-sa-category is-active" : "ct-sa-category"}
              aria-pressed={item.id === category?.id}
              onClick={() => chooseCategory(item.id)}>
              <span className="ct-sa-category-copy">{(() => { const Icon = categoryIcons[item.id] ?? ShieldCheck; return <Icon className="ct-sa-item-icon" size={19} aria-hidden="true" />; })()}<strong>{item.title}</strong></span><ChevronRight size={16} />
            </button>
          ))}
        </div>
        {category && <p className="ct-sa-category-description">{category.description}</p>}
      </div>

      {category && (
        <div className="ct-sa-stage" ref={servicesStageRef} style={{ scrollMarginTop: "104px" }}>
          <div className="ct-sa-stage-heading">
            <span>02</span>
            <div><strong>Choose a service</strong><small>Select the specific account you want to protect.</small></div>
          </div>
          <div className="ct-sa-service-list">
            {services.map((item) => (
              <button key={item.id} type="button"
                className={item.id === service?.id ? "ct-sa-service is-active" : "ct-sa-service"}
                aria-pressed={item.id === service?.id}
                onClick={() => chooseService(item.id)}>
                <span className="ct-sa-service-title"><ServiceMark id={item.id} fallback={serviceIcons[item.id] ?? ShieldCheck} /><strong>{item.name}</strong></span><span>{item.description}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {service && (
        <div className="ct-sa-stage" ref={guideStageRef} style={{ scrollMarginTop: "104px" }}>
          <div className="ct-sa-stage-heading">
            <span>03</span>
            <div><strong>{service.name} protection guide</strong><small>Open a topic when you are ready to work through it.</small></div>
          </div>
          {service.safetyNote && <div className="ct-sa-safety-note">{service.safetyNote}</div>}
          <label className="ct-sa-search">
            <Search size={16} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a protection topic…" />
          </label>
          <div className="ct-sa-topic-list">
            {visibleTopics.map((topic) => {
              const expanded = expandedTopicIds.includes(topic.id);
              const completed = completedTopicIds.includes(topic.id);
              return (
                <article className="ct-sa-topic" key={topic.id}>
                  <button type="button" className="ct-sa-topic-trigger" aria-expanded={expanded}
                    onClick={() => toggleTopic(topic.id)}>
                    <span className="ct-sa-topic-copy"><strong>{topic.title}</strong><small>{topic.summary}</small><small className="ct-sa-topic-hint">Click to see protection steps</small></span>
                    {completed && <span className="ct-sa-complete">Reviewed</span>}
                    {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>
                  {expanded && (
                    <div className="ct-sa-topic-body">
                      <div className="ct-sa-steps-heading">Protection steps</div>
                      <ol>{topic.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                      {topic.warning && <div className="ct-sa-warning"><strong>Important</strong><div>{topic.warning}</div></div>}
                      <div className="ct-sa-verify"><strong><ShieldCheck size={15} /> VERIFY</strong><div>{topic.verify}</div></div>
                      {topic.recovery && <div className="ct-sa-recovery"><strong>If you lose access</strong><div>{topic.recovery}</div></div>}
                      <label className="ct-sa-progress">
                        <input type="checkbox" checked={completed}
                          onChange={(event) => {
                            const checked = event.target.checked;
                            markTopicCompleted(topic.id, checked);
                            if (completionCloseTimerRef.current !== null) {
                              window.clearTimeout(completionCloseTimerRef.current);
                              completionCloseTimerRef.current = null;
                            }
                            if (checked) {
                              // Let the checked state remain visible before the guide collapses.
                              completionCloseTimerRef.current = window.setTimeout(() => {
                                setExpandedTopicIds((current) => current.filter((id) => id !== topic.id));
                                completionCloseTimerRef.current = null;
                              }, 900);
                            }
                          }}
                          disabled={progressSession !== "ready"} />
                        <span>I have reviewed these steps</span>
                      </label>
                      <p className="ct-sa-progress-note">
                        {progressSession === "ready"
                          ? "This records learning progress only. CybaKong does not inspect or change the account."
                          : "Learning progress cannot be saved until your CybaKong session is verified."}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
            {!visibleTopics.length && <p className="ct-sa-no-results">No topics match that search. Try another word.</p>}
          </div>
        </div>
      )}

      <footer className="ct-sa-principle">
        <strong>Understand → Change → Verify → Maintain</strong>
        <span>Never share your password, PIN, OTP, recovery code, recovery phrase or private key.</span>
      </footer>
    </section>
  );
}

const styles = `
.ct-sa-explorer{display:grid;gap:16px;color:#eaf3f6}
.ct-sa-intro,.ct-sa-stage,.ct-sa-principle{border:1px solid rgba(107,190,190,.2);border-radius:16px;background:linear-gradient(145deg,rgba(13,37,52,.96),rgba(8,25,38,.96));padding:18px}
.ct-sa-eyebrow{display:inline-flex;align-items:center;gap:7px;color:#65d3c5;font-size:.7rem;font-weight:900;letter-spacing:.1em}
.ct-sa-intro h2{margin:9px 0 5px;font-size:1.35rem;color:#fff}
.ct-sa-intro p,.ct-sa-category-description{margin:0;color:#b7cbd3;font-size:.88rem;line-height:1.6}
.ct-sa-storage-status{margin-top:8px!important;color:#65d3c5!important;font-size:.74rem!important}
.ct-sa-stage-heading{display:flex;align-items:center;gap:11px;margin-bottom:13px}
.ct-sa-stage-heading>span{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:rgba(85,199,188,.12);color:#65d3c5;font-size:.75rem;font-weight:900}
.ct-sa-stage-heading strong,.ct-sa-stage-heading small{display:block}
.ct-sa-stage-heading strong{color:#fff;font-size:.94rem}
.ct-sa-stage-heading small{margin-top:3px;color:#a9c0ca;font-size:.76rem;line-height:1.45}
.ct-sa-category-list,.ct-sa-service-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px}
.ct-sa-category,.ct-sa-service{display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;border:1px solid rgba(150,190,205,.18);border-radius:11px;background:rgba(255,255,255,.035);color:#dce9ed;padding:12px;cursor:pointer}
.ct-sa-category strong,.ct-sa-service strong{font-size:.82rem;color:#eaf3f6!important}.ct-sa-category{color:#eaf3f6!important;text-align:left}.ct-sa-category.is-active{color:#fff!important}.ct-sa-category-copy{display:inline-flex!important;align-items:center;justify-content:flex-start;gap:9px;min-width:0;margin:0!important}.ct-sa-category-copy strong{display:inline;text-align:left}
.ct-sa-category.is-active,.ct-sa-service.is-active{border-color:#55c7bc;background:rgba(85,199,188,.11);color:#fff}
.ct-sa-category-description{margin-top:11px}
.ct-sa-service{display:block;text-align:left}.ct-sa-service-title{display:flex!important;align-items:center;justify-content:flex-start;gap:9px;margin:0!important;text-align:left}.ct-sa-service-title strong{display:inline;text-align:left}.ct-sa-item-icon{flex:0 0 auto;color:#65d3c5}.ct-sa-brand-logo{display:block;flex:0 0 22px;width:22px;height:22px;object-fit:contain}.ct-sa-brand-initial{display:grid;place-items:center;flex:0 0 22px;width:22px;height:22px;border:1px solid rgba(101,211,197,.38);border-radius:7px;background:rgba(85,199,188,.12);color:#83e2d8;font-size:.78rem;font-weight:900;line-height:1}.ct-sa-service>span:not(.ct-sa-service-title){text-align:left}.ct-sa-category.is-active .ct-sa-item-icon,.ct-sa-service.is-active .ct-sa-item-icon{color:#8ce5d9}
.ct-sa-service span{display:block;margin-top:5px;color:#a9c0ca;font-size:.73rem;line-height:1.45}
.ct-sa-safety-note,.ct-sa-warning,.ct-sa-recovery{padding:11px 12px;border-radius:10px;background:rgba(243,183,83,.09);border:1px solid rgba(243,183,83,.24);color:#f0d7a9;font-size:.82rem;line-height:1.6;margin-bottom:12px}
.ct-sa-search{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid rgba(150,190,205,.2);border-radius:10px;color:#9db8c3;margin-bottom:10px}
.ct-sa-search input{width:100%;border:0;outline:0;background:transparent;color:#fff;font:inherit;font-size:.84rem}
.ct-sa-search input::placeholder{color:#8da6b1}
.ct-sa-topic-list{display:grid;gap:8px}
.ct-sa-topic{border:1px solid rgba(150,190,205,.18);border-radius:12px;background:rgba(255,255,255,.025);overflow:hidden}
.ct-sa-topic-trigger{width:100%;display:flex;align-items:center;gap:10px;text-align:left;border:0;background:transparent;color:#eaf3f6;padding:13px;cursor:pointer}
.ct-sa-topic-copy{flex:1;min-width:0}
.ct-sa-topic-copy strong,.ct-sa-topic-copy small{display:block}
.ct-sa-topic-copy strong{font-size:.86rem;color:#f4f8fa!important}
.ct-sa-topic-copy small{display:block;margin-top:5px;color:#a9c0ca;font-size:.75rem;line-height:1.5}.ct-sa-topic-copy .ct-sa-topic-hint{color:#65d3c5;font-size:.68rem;font-weight:800;letter-spacing:.02em}
.ct-sa-complete{font-size:.68rem;font-weight:800;color:#65d3c5;white-space:nowrap}
.ct-sa-topic-body{margin:10px 10px 12px;padding:16px;border-radius:12px;background:linear-gradient(145deg,#f5f7f6,#eaf0ef);border:1px solid #cbd9d7;color:#233640!important;font-size:.86rem;line-height:1.7}.ct-sa-topic-body,.ct-sa-topic-body p,.ct-sa-topic-body li,.ct-sa-topic-body span,.ct-sa-topic-body strong{color:#233640!important}.ct-sa-topic-body strong{font-weight:800}.ct-sa-topic-body ol{color:#233640!important}
.ct-sa-steps-heading{font-weight:900;color:#087f78!important;margin:3px 0 10px;font-size:.9rem;letter-spacing:.02em}
.ct-sa-topic-body ol{padding-left:21px;margin:0;display:grid;gap:8px}
.ct-sa-topic-body li{padding-left:3px}
.ct-sa-warning{margin:13px 0 0;background:#fff3dc;border-color:#e7c78b;color:#674718!important}.ct-sa-warning strong,.ct-sa-warning div{color:#674718!important}
.ct-sa-verify{display:grid;gap:5px;margin-top:13px;padding:12px;border-radius:10px;background:rgba(85,199,188,.08);border:1px solid rgba(85,199,188,.23)}
.ct-sa-verify{background:#e4f4f0;border-color:#9bcfc3;color:#21443e!important}.ct-sa-verify>strong{display:flex;align-items:center;gap:6px;color:#087f78!important;font-size:.72rem;letter-spacing:.08em}.ct-sa-verify div{color:#21443e!important}
.ct-sa-recovery{margin:12px 0 0;background:#e9edf5;border-color:#c3ccdc;color:#29364b!important}.ct-sa-recovery div{color:#29364b!important}
.ct-sa-recovery strong{display:block;color:#fff;margin-bottom:4px}
.ct-sa-progress{display:flex;align-items:center;gap:9px;margin-top:14px;font-weight:800;font-size:.78rem}
.ct-sa-progress input{width:17px;height:17px;accent-color:#55c7bc}
.ct-sa-progress-note,.ct-sa-no-results{color:#9eb5bf;font-size:.72rem;margin:7px 0 0}
.ct-sa-principle{display:grid;gap:6px;border-color:rgba(243,190,90,.25);background:rgba(117,82,27,.12)}
.ct-sa-principle strong{color:#f1c66d;font-size:.86rem}
.ct-sa-principle span{color:#c5d4d9;font-size:.76rem;line-height:1.5}
.ct-sa-empty{padding:18px;border:1px solid rgba(107,190,190,.2);border-radius:14px;color:#c5d4d9}
@media(max-width:600px){.ct-sa-intro,.ct-sa-stage,.ct-sa-principle{padding:14px}.ct-sa-category-list,.ct-sa-service-list{grid-template-columns:1fr}.ct-sa-topic-trigger{padding:12px}.ct-sa-complete{font-size:.62rem}}
`;
