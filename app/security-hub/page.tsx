"use client";

import { useEffect, useState, type ElementType } from "react";
import {
  ShieldCheck,
  SearchCheck,
  FlaskConical,
  Siren,
  Bot,
  MessageCircle,
  LockKeyhole,
  FolderLock,
  Smartphone,
  CreditCard,
  GlobeLock,
  Shield,
  WalletCards,
  BadgeCheck,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

const tools = [
  {
    icon: LockKeyhole,
    title: "Secure Your Accounts",
    description:
      "Protect your banking, crypto, social media, email, password managers, cloud storage and other important accounts.",
    href: "/secure-accounts",
    label: "Secure my accounts",
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "Knowledge",
    description:
      "Build your understanding of cybersecurity through practical, easy-to-follow guidance.",
    href: "/knowledge",
    label: "Explore knowledge",
  },
  {
    icon: ShieldCheck,
    title: "Security Health Check",
    description:
      "Review your security habits and get a practical snapshot of areas that may need attention.",
    href: "/assessment",
    label: "Check my security",
  },
  {
    icon: SearchCheck,
    title: "Analyze a Suspicious Message",
    description:
      "Paste a suspicious message and check for pressure, credential requests, impersonation and other warning signs.",
    href: "/analyzer",
    label: "Analyze message",
  },
  {
    icon: FlaskConical,
    title: "Practice Security Simulations",
    description:
      "Train with realistic situations involving payments, fake bank representatives, screenshots and crypto requests.",
    href: "/simulations",
    label: "Start simulation",
  },
  {
    icon: Siren,
    title: "Security Emergency",
    description:
      "Something already happened? Follow a structured response path to preserve evidence, secure accounts and recover safely.",
    href: "/emergency",
    label: "Get emergency guidance",
  },
  {
    icon: Bot,
    title: "Verify Security Assistant",
    description:
      "Not sure which tool to use? Start here and follow a structured path based on what happened.",
    href: "/assistant",
    label: "Open assistant",
  },
  {
    icon: MessageCircle,
    title: "Get Human Assistance",
    description:
      "For situations that need context, review or professional assistance, send a consultation request.",
    href: "/consultancy",
    label: "Request assistance",
  },
];

const exploreLinks = [
  { title: "Learning", href: "/learn" },
  { title: "Verify This", href: "/verify" },
  { title: "Scam Analyzer", href: "/analyzer" },
  { title: "Simulations", href: "/simulations" },
  { title: "Security Emergency", href: "/emergency" },
  { title: "Security Health", href: "/assessment" },
  { title: "Knowledge Center", href: "/knowledge" },
  { title: "Secure Your Accounts", href: "/secure-accounts" },
  { title: "Tools", href: "/tools" },
  { title: "Get Help", href: "/consultancy" },
];

const snapshotItems = [
  {
    icon: Siren,
    title: "Incidents",
    status: "No saved incidents yet",
    description:
      "Your security incident records will appear here when the incident-tracking system is connected.",
    href: "/emergency",
    label: "Emergency guidance",
  },
];

type Assessment = {
  id: string;
  score: number;
  risk_level: string;
  created_at: string;
};

type AssessmentHistoryItem = Assessment;

type AssessmentAnswer = {
  slug: string;
  answer: string;
  sortOrder: number;
};

type SecurityCategory = {
  icon: ElementType;
  title: string;
  slugs: string[];
  sortOrders: number[];
  advice: string;
  whyItMatters: string;
  actions: string[];
  nextStep: string;
  nextHref: string;
};

/*
 * These sort orders mirror the CURRENT 22-question Security Health Check.
 *
 * 1,2,4,13   Account Security
 * 3,14       Data & Recovery Security
 * 5,6,7,19   Device & Mobile Security
 * 8,9,10     Scam & Social Engineering
 * 11,12      Financial Security
 * 15         Network & Internet Security
 * 16,21      Privacy & Personal Data
 * 17,18      Digital Asset Security
 * 20         Incident Response & Readiness
 * 22         Identity Protection
 *
 * Sort order is the primary mapping because it follows the exact
 * 22-question assessment currently used by the database. Slugs remain
 * as a compatibility fallback for older saved assessments.
 */
const securityCategories: SecurityCategory[] = [
  {
    icon: LockKeyhole,
    title: "Account Security",
    slugs: ["unique-passwords", "mfa-enabled", "password-manager", "otp-protection"],
    sortOrders: [1, 2, 4, 13],
    advice: "Strengthen the accounts that matter most with unique passwords and MFA.",
    whyItMatters: "Weak, reused or poorly protected credentials can turn one compromised account into access to other accounts and personal information.",
    actions: [
      "Review your most important accounts first, especially email, banking, social media and accounts used for recovery.",
      "Use a unique, strong password for each important account and avoid reusing passwords across services.",
      "Enable multi-factor authentication where available and never share OTPs, PINs, passwords or recovery codes.",
      "Set up a secure recovery method so you can regain access without relying on an untrusted person.",
    ],
    nextStep: "Review your important accounts and strengthen unique passwords, MFA and credential protection.",
    nextHref: "/assessment",
  },
  {
    icon: FolderLock,
    title: "Data & Recovery Security",
    slugs: ["recovery-method", "backup-awareness", "account-recovery"],
    sortOrders: [3, 14],
    advice: "Prepare for loss of access with working recovery methods and tested backups.",
    whyItMatters: "A security incident can become much more damaging when you cannot recover an account or restore important information after losing access.",
    actions: [
      "Review recovery methods for your important accounts and make sure they are current and controlled by you.",
      "Back up important files and confirm that you know where the backups are stored.",
      "Test recovery steps before an emergency so you are not learning them for the first time during an incident.",
      "Keep recovery information protected and never give recovery codes or secrets to another person.",
    ],
    nextStep: "Review your recovery methods and make sure important files and accounts can be recovered safely.",
    nextHref: "/emergency",
  },
  {
    icon: Smartphone,
    title: "Device & Mobile Security",
    slugs: ["software-updates", "screen-lock", "official-apps", "suspicious-downloads"],
    sortOrders: [5, 6, 7, 19],
    advice: "Keep your phone and computer updated, locked and protected from untrusted software.",
    whyItMatters: "Your devices are the gateway to your accounts, messages, payments and personal information. Outdated software, weak screen locks or untrusted apps can increase the chance of compromise.",
    actions: [
      "Install current security updates for your phone, computer and important applications.",
      "Use a strong screen lock and do not leave important devices unlocked where others can access them.",
      "Install applications mainly from official or trusted sources.",
      "Avoid unexpected APKs, cracked software and files from untrusted sources.",
    ],
    nextStep: "Install current security updates, use a strong screen lock and avoid untrusted apps and files.",
    nextHref: "/knowledge",
  },
  {
    icon: MessageCircle,
    title: "Scam & Social Engineering",
    slugs: ["link-verification", "urgency-pressure", "independent-contact"],
    sortOrders: [8, 9, 10],
    advice: "Pause under pressure and independently verify links, identities and requests.",
    whyItMatters: "Scams often work by creating urgency, fear, authority or excitement before the target has time to verify what is happening.",
    actions: [
      "Pause when a message pressures you to act immediately, keep something secret or fear a consequence.",
      "Verify unexpected links before opening them and check where they actually lead.",
      "If someone claims to represent a bank, company or support team, contact the organisation through an official route you found independently.",
      "Never let a message's urgency replace independent verification.",
    ],
    nextStep: "Practice pausing before responding to urgent messages and verify through an official channel.",
    nextHref: "/simulations",
  },
  {
    icon: CreditCard,
    title: "Financial Security",
    slugs: ["payment-verification", "pos-verification", "transfer-verification"],
    sortOrders: [11, 12],
    advice: "Verify the recipient, amount and purpose before approving payments or transfers.",
    whyItMatters: "A payment can look ordinary while containing a wrong recipient, wrong amount or manipulated transaction details. Once money is sent, recovery may be difficult.",
    actions: [
      "Confirm who you are paying and why before authorizing the transaction.",
      "Check the final amount yourself instead of relying only on what another person tells you.",
      "When using a POS or payment terminal, keep control of the transaction and verify the amount before authorization.",
      "If a payment request changes suddenly or creates pressure, stop and verify it through an independent channel.",
    ],
    nextStep: "Before your next transfer or POS payment, verify the recipient and final amount independently.",
    nextHref: "/simulations",
  },
  {
    icon: GlobeLock,
    title: "Network & Internet Security",
    slugs: ["public-wifi", "network-security", "secure-browsing"],
    sortOrders: [15],
    advice: "Use trusted connections and be careful with sensitive activity on unfamiliar networks.",
    whyItMatters: "Unfamiliar networks can create opportunities for interception, impersonation or unsafe browsing, especially when you are entering credentials or handling sensitive information.",
    actions: [
      "Prefer trusted networks for sensitive activity such as account access and important transactions.",
      "Avoid unnecessary sensitive activity on public or unfamiliar Wi-Fi.",
      "Verify the website and address before entering credentials or personal information.",
      "If a network or website behaves unexpectedly, stop and verify before continuing.",
    ],
    nextStep: "Use trusted connections for sensitive activity and verify websites before entering credentials.",
    nextHref: "/knowledge",
  },
  {
    icon: Shield,
    title: "Privacy & Personal Data",
    slugs: ["social-media-privacy", "data-sharing", "permission-review"],
    sortOrders: [16, 21],
    advice: "Reduce unnecessary exposure of personal information and review permissions.",
    whyItMatters: "Personal information can be combined and reused for impersonation, fraud, targeted scams and account compromise. Excessive app or website permissions can increase unnecessary exposure.",
    actions: [
      "Review privacy and security settings on your social-media accounts.",
      "Review app and website permissions before allowing access to personal information.",
      "Reduce sensitive information that is publicly visible when it is not necessary.",
      "Before sharing personal data, ask who is requesting it, why they need it and whether the request is legitimate.",
    ],
    nextStep: "Review privacy settings, app permissions and the personal information you share publicly.",
    nextHref: "/knowledge",
  },
  {
    icon: WalletCards,
    title: "Digital Asset Security",
    slugs: ["crypto-secrets", "crypto-transaction-check"],
    sortOrders: [17, 18],
    advice: "Protect recovery secrets and verify wallet details before signing or sending.",
    whyItMatters: "A recovery phrase or private key can provide control over a wallet. A transaction sent to the wrong network, address or amount may be difficult or impossible to reverse.",
    actions: [
      "Keep recovery phrases and private keys completely secret and never share them with support agents or other people.",
      "Verify the network, destination address and amount before signing or sending.",
      "Treat unexpected wallet requests, links and messages as untrusted until independently verified.",
      "If something looks wrong, stop before signing and seek reliable guidance rather than guessing.",
    ],
    nextStep: "If you use crypto, protect recovery phrases and private keys and verify every transaction.",
    nextHref: "/crypto",
  },
  {
    icon: Siren,
    title: "Incident Response & Readiness",
    slugs: ["incident-plan", "incident-response"],
    sortOrders: [20],
    advice: "Know what to do when an account, device or payment has been compromised.",
    whyItMatters: "The first actions after a suspected compromise can affect how much damage occurs and whether useful evidence is preserved for recovery or reporting.",
    actions: [
      "Know how to secure the affected account or device and prevent further unauthorized access.",
      "Preserve relevant evidence such as messages, transaction details, screenshots or other records before deleting anything unnecessarily.",
      "Use official recovery and reporting channels rather than responding to people who suddenly offer to 'fix' the incident.",
      "If money, identity information or important accounts are involved, escalate for appropriate human assistance.",
    ],
    nextStep: "Learn the first steps to secure the account, preserve evidence and recover safely.",
    nextHref: "/emergency",
  },
  {
    icon: BadgeCheck,
    title: "Identity Protection",
    slugs: ["identity-verification", "identity-information"],
    sortOrders: [22],
    advice: "Verify who is requesting sensitive identity information before sharing it.",
    whyItMatters: "Identity information can be used for impersonation, fraud and social engineering. A request can sound legitimate while coming from an unverified person or channel.",
    actions: [
      "Identify who is requesting the information and independently verify the person or organisation.",
      "Understand why the information is needed before sending it.",
      "Use a legitimate, independently verified channel rather than a contact method supplied only inside an unexpected message.",
      "If you cannot verify the request, do not send sensitive identity information yet.",
    ],
    nextStep: "Verify the requester, purpose and legitimate channel before sending sensitive identity information.",
    nextHref: "/knowledge",
  },
];

function scoreAnswer(answer: string): number | null {
  const normalized = answer.trim().toLowerCase();

  if (["yes", "safe", "correct", "true"].includes(normalized)) return 100;

  if ([
    "no",
    "unsafe",
    "incorrect",
    "false",
    "no / not sure",
    "not sure",
    "not_sure",
    "unsure",
    "maybe",
    "uncertain",
  ].includes(normalized)) return 0;

  // Not applicable is intentionally excluded from scoring.
  if (["not applicable", "not_applicable", "n/a", "na"].includes(normalized)) {
    return null;
  }

  return null;
}

function getCategoryStatus(score: number): string {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

type ScorePresentation = {
  status: string;
  color: string;
  background: string;
  border: string;
  recommendation: string;
};

function getScorePresentation(score: number): ScorePresentation {
  const safeScore = Math.max(0, Math.min(100, score));

  if (safeScore >= 80) {
    return {
      status: "Strong",
      color: "#177245",
      background: "#edf8f1",
      border: "#a9d9bc",
      recommendation: "Keep your current security habits consistent and continue improving where you can.",
    };
  }

  if (safeScore >= 60) {
    return {
      status: "Good",
      color: "#2563a6",
      background: "#eef5fb",
      border: "#b9d4ea",
      recommendation: "You're on the right track. Strengthen the remaining weak areas to improve your security.",
    };
  }

  if (safeScore >= 31) {
    return {
      status: "Needs attention",
      color: "#9a6700",
      background: "#fff7e6",
      border: "#ead39a",
      recommendation: "Review the security areas below and make practical improvements, starting with your weakest areas.",
    };
  }

  return {
    status: "Priority area",
    color: "#b42318",
    background: "#fff0ef",
    border: "#efb4ae",
    recommendation: "Take action now. Start with your weakest security areas and address the highest-risk habits first.",
  };
}

export default function SecurityHub() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [assessment, setAssessment] = useState<Assessment | null>(null);

  const [assessmentHistory, setAssessmentHistory] = useState<
    AssessmentHistoryItem[]
  >([]);

  const [assessmentAnswers, setAssessmentAnswers] = useState<
    AssessmentAnswer[]
  >([]);

  const [assessmentLoading, setAssessmentLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    let mounted = true;

    async function initialize() {
      setLoading(true);
      setAssessmentLoading(true);

      /*
       * getUser() can throw AuthSessionMissingError when there is no
       * authenticated session. That is a normal signed-out state, not
       * a page-breaking error, so handle it explicitly.
       */
      let currentUser: any = null;

      try {
        const {
          data: { user: fetchedUser },
          error,
        } = await supabase.auth.getUser();

        if (error) {
          console.warn("Security Hub auth check:", error.message);
        } else {
          currentUser = fetchedUser ?? null;
        }
      } catch (authError: any) {
        /*
         * No active session is expected when a visitor opens the Hub
         * while signed out. Treat it as signed out instead of allowing
         * Supabase's AuthSessionMissingError to crash the page.
         */
        if (
          authError?.name !== "AuthSessionMissingError" &&
          authError?.message !== "Auth session missing!"
        ) {
          console.error("Security Hub auth error:", authError);
        }
        currentUser = null;
      }

      if (!mounted) return;

      setUser(currentUser);
      setLoading(false);

      if (!currentUser) {
        setAssessment(null);
        setAssessmentHistory([]);
        setAssessmentAnswers([]);
        setAssessmentLoading(false);
        return;
      }

      await loadLatestAssessment(currentUser.id);
    }

    async function handleAuthChange(
      currentUser: typeof user,
    ) {
      if (!mounted) return;

      setUser(currentUser ?? null);

      if (!currentUser) {
        setAssessment(null);
        setAssessmentHistory([]);
        setAssessmentAnswers([]);
        setAssessmentLoading(false);
        return;
      }

      await loadLatestAssessment(currentUser.id);
    }

    async function loadLatestAssessment(userId: string) {
      if (!mounted) return;

      setAssessmentLoading(true);

      /*
       * IMPORTANT:
       * This query is explicitly scoped to the authenticated
       * Supabase user's UUID.
       *
       * A different account therefore cannot receive another
       * account's assessment history.
       */
      const { data: history, error } = await supabase
        .from("security_assessments")
        .select("id, score, risk_level, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

      if (!mounted) return;

      if (error) {
        console.error("Security Hub assessment history error:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        });

        setAssessment(null);
        setAssessmentHistory([]);
        setAssessmentAnswers([]);
        setAssessmentLoading(false);

        return;
      }

      const recentAssessments =
        (history ?? []) as AssessmentHistoryItem[];

      /*
       * If the authenticated user has no assessment records,
       * these remain empty/null.
       *
       * There is deliberately NO fallback score.
       */
      setAssessmentHistory(recentAssessments);

      const latestAssessment =
        recentAssessments.length > 0
          ? recentAssessments[0]
          : null;

      setAssessment(latestAssessment);

      if (!latestAssessment) {
        setAssessmentAnswers([]);
        setAssessmentLoading(false);
        return;
      }

      const { data: answerRows, error: answersError } = await supabase
        .from("assessment_answers")
        .select("question_id, answer")
        .eq("assessment_id", latestAssessment.id);

      if (answersError) {
        console.error("Security Hub answers error:", {
          message: answersError.message,
          details: answersError.details,
          hint: answersError.hint,
          code: answersError.code,
        });

        setAssessmentAnswers([]);
        setAssessmentLoading(false);

        return;
      }

      if (!answerRows || answerRows.length === 0) {
        setAssessmentAnswers([]);
        setAssessmentLoading(false);
        return;
      }

      const questionIds = answerRows
        .map((row) => row.question_id)
        .filter(Boolean);

      let questionRows:
        | { id: string; slug: string; sort_order: number | null }[]
        | null = null;
      let questionsError: any = null;

      const primaryQuestionQuery = await supabase
        .from("security_assessment_questions")
        .select("id, slug, sort_order")
        .in("id", questionIds);

      questionRows = primaryQuestionQuery.data;
      questionsError = primaryQuestionQuery.error;

      /*
       * Some older assessment records may point to question IDs that are
       * stored in the legacy assessment_questions table. Fall back not only
       * on an error, but also when the primary table returns no matching
       * rows. This keeps older saved assessments visible in the Hub.
       */
      if (
        questionsError ||
        !questionRows ||
        questionRows.length === 0
      ) {
        const fallbackQuestionQuery = await supabase
          .from("assessment_questions")
          .select("id, slug, sort_order")
          .in("id", questionIds);

        questionRows = fallbackQuestionQuery.data;
        questionsError = fallbackQuestionQuery.error;
      }

      if (questionsError) {
        console.error("Security Hub questions error:", {
          message: questionsError.message,
          details: questionsError.details,
          hint: questionsError.hint,
          code: questionsError.code,
        });

        setAssessmentAnswers([]);
        setAssessmentLoading(false);

        return;
      }

      const questionById = new Map(
        (questionRows ?? []).map((question) => [
          question.id,
          question,
        ]),
      );

      /*
       * Normalize the database rows into the exact shape used by the Hub.
       *
       * Do not return null from map() and then use a type predicate here.
       * TypeScript can otherwise infer a union that conflicts with the
       * AssessmentAnswer definition. We also require a real sort_order
       * because the current 15-question assessment uses it to map answers
       * to the correct security category.
       */
      const normalizedAnswers: AssessmentAnswer[] = answerRows.flatMap(
        (row): AssessmentAnswer[] => {
          const question = questionById.get(row.question_id);

          if (!question || question.sort_order == null) {
            return [];
          }

          return [
            {
              slug: question.slug,
              answer: String(row.answer ?? ""),
              sortOrder: question.sort_order,
            },
          ];
        },
      );

      setAssessmentAnswers(normalizedAnswers);
      setAssessmentLoading(false);
    }

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const currentUser = session?.user ?? null;

        /*
         * Defer the database work slightly so Supabase can finish
         * updating its auth state before we query user-specific data.
         */
        setTimeout(() => {
          void handleAuthChange(currentUser);
        }, 0);
      },
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <main>
        <section className="section">
          <div className="result">
            Loading your Security Hub...
          </div>
        </section>
      </main>
    );
  }

  if (!user) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">SECURITY HUB</div>

            <h1>Your security workspace</h1>

            <p>
              Sign in to access your personal security workspace,
              assessments, simulations and saved security information.
            </p>

            <div className="actions">
              <Link className="button primary" href="/login">
                Sign in
              </Link>

              <Link className="button" href="/">
                Return home
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // Derive the displayed risk/status from the score so the Hub
  // cannot disagree with the assessment page because of a stale
  // or differently-worded database risk_level value.
  const scorePresentation = assessment
    ? getScorePresentation(assessment.score)
    : null;

  const derivedRiskLevel = assessment
    ? assessment.score >= 80
      ? "Strong"
      : assessment.score >= 60
        ? "Good"
        : assessment.score >= 31
          ? "Needs attention"
          : "Priority area"
    : null;

  const answerBySlug = new Map(
    assessmentAnswers.map((item) => [
      item.slug,
      item.answer,
    ]),
  );

  const answerBySortOrder = new Map(
    assessmentAnswers
      .filter((item) => item.sortOrder !== undefined)
      .map((item) => [
        item.sortOrder as number,
        item.answer,
      ]),
  );

  const categoryResults = securityCategories
    .map((category) => {
      /*
       * The current assessment is category-driven and has 15 questions.
       * Use database sort_order first so the Hub follows the exact order
       * used by the current assessment. Slugs remain a compatibility
       * fallback for older saved assessments.
       */
      const orderedAnswers = category.sortOrders
        .map((sortOrder) => answerBySortOrder.get(sortOrder))
        .filter(
          (answer): answer is string => Boolean(answer),
        );

      const slugAnswers = category.slugs
        .map((slug) => answerBySlug.get(slug))
        .filter(
          (answer): answer is string => Boolean(answer),
        );

      const answered =
        orderedAnswers.length > 0
          ? orderedAnswers
          : slugAnswers;

      const scores = answered
        .map(scoreAnswer)
        .filter(
          (score): score is number => score !== null,
        );

      if (scores.length === 0) {
        return null;
      }

      const score = Math.round(
        scores.reduce(
          (total, value) => total + value,
          0,
        ) / scores.length,
      );

      return {
        ...category,
        score,
        status: getCategoryStatus(score),
        answeredCount: scores.length,
      };
    })
    .filter(
      (
        category,
      ): category is SecurityCategory & {
        score: number;
        status: string;
        answeredCount: number;
      } => category !== null,
    );

  /*
   * Every applicable area below 80 is an improvement area.
   * A 67/100 overall score can therefore never produce an
   * "Excellent" message merely because category data is missing.
   */
  const improvementCategories = [...categoryResults]
    .filter((category) => category.score < 80)
    .sort((a, b) => a.score - b.score);

  const priorityCategories = improvementCategories.filter(
    (category) => category.score < 60,
  );

  const weakestCategory =
    improvementCategories[0] ?? null;

  const riskMessage =
    assessment && scorePresentation
      ? scorePresentation.recommendation
      : "Complete your Security Health Check to create your first security snapshot.";

  const overallScoreStatus = assessment
    ? scorePresentation?.status ?? getCategoryStatus(assessment.score)
    : "Not assessed";

  const overallScore = assessment
    ? Math.max(0, Math.min(100, assessment.score))
    : 0;

  const previousAssessment =
    assessmentHistory[1] ?? null;

  const scoreChange =
    assessment && previousAssessment
      ? assessment.score - previousAssessment.score
      : null;

  const formatAssessmentDate = (date: string) =>
    new Intl.DateTimeFormat("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(date));

  const progressMessage =
    scoreChange === null
      ? "Complete another assessment later to start tracking your progress."
      : scoreChange > 0
        ? `Your score improved by ${scoreChange} point${scoreChange === 1 ? "" : "s"} since your previous assessment.`
        : scoreChange < 0
          ? `Your score changed by ${Math.abs(scoreChange)} point${Math.abs(scoreChange) === 1 ? "" : "s"} since your previous assessment. Use your priority areas to strengthen your next result.`
          : "Your score is unchanged from your previous assessment. Keep working on your priority areas.";

  const priorityCardStyles = `
    .security-priority-card {
      transition:
        border-color 160ms ease,
        box-shadow 160ms ease,
        transform 160ms ease;
    }

    .security-priority-card:hover {
      border-color: #0b4f71 !important;
      box-shadow: 0 8px 24px rgba(11, 79, 113, 0.14);
      transform: translateY(-1px);
    }

    .security-priority-card:hover > summary {
      background: #eef7fb;
    }

    .security-priority-card[open] {
      border-color: #0b4f71 !important;
      box-shadow: 0 6px 20px rgba(11, 79, 113, 0.1);
    }

    .security-priority-card[open] > summary {
      background: #eef7fb;
    }

    .security-priority-card > summary:focus-visible {
      outline: 3px solid rgba(11, 79, 113, 0.25);
      outline-offset: -3px;
      background: #eef7fb;
    }

    .security-priority-card > summary::-webkit-details-marker {
      display: none;
    }

    .security-priority-chevron {
      color: #0b4f71;
      transition: transform 160ms ease;
    }

    .security-priority-card[open] .security-priority-chevron {
      transform: rotate(180deg);
    }

    .security-explore {
      margin-top: 1.25rem;
      border-radius: 0.75rem;
      overflow: hidden;
    }

    .security-explore > summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      cursor: pointer;
      list-style: none;
      padding: 0.9rem 1.1rem;
      background: #0b4f71;
      color: #ffffff;
      font-weight: 800;
      border-radius: 0.75rem;
      transition: background-color 160ms ease, box-shadow 160ms ease;
    }

    .security-explore > summary::-webkit-details-marker {
      display: none;
    }

    .security-explore > summary:hover {
      background: #083d58;
      box-shadow: 0 6px 18px rgba(11, 79, 113, 0.18);
    }

    .security-explore > summary:focus-visible {
      outline: 3px solid rgba(11, 79, 113, 0.25);
      outline-offset: 3px;
    }

    .security-explore[open] > summary {
      border-radius: 0.75rem 0.75rem 0 0;
    }

    .security-explore-menu {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.6rem;
      padding: 0.8rem;
      background: #ffffff;
      border: 1px solid #d9e2e7;
      border-top: 0;
      border-radius: 0 0 0.75rem 0.75rem;
    }

    .security-explore-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      min-height: 3rem;
      padding: 0.75rem 0.85rem;
      border: 1px solid #d9e2e7;
      border-radius: 0.55rem;
      background: #f8fbfc;
      color: #123247;
      text-decoration: none;
      font-weight: 700;
      transition: border-color 160ms ease, background-color 160ms ease, transform 160ms ease;
    }

    .security-explore-link:hover {
      border-color: #0b4f71;
      background: #eef7fb;
      transform: translateY(-1px);
    }

    .security-back-to-top {
      display: flex;
      justify-content: center;
      padding: 0 1rem 2rem;
    }

    .security-back-to-top a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 2.8rem;
      padding: 0.65rem 1rem;
      border: 1px solid #b9dfe3;
      border-radius: 999px;
      background: #eef7f8;
      color: #0b4f71;
      text-decoration: none;
      font-weight: 800;
    }

    .security-back-to-top a:hover {
      background: #dfeff2;
    }

    @media (max-width: 700px) {
      .security-explore-menu {
        grid-template-columns: 1fr;
      }

      .security-explore > summary {
        min-height: 3.25rem;
        padding: 0.9rem 1rem;
      }

      .security-explore-link {
        min-height: 3.15rem;
      }
    }
  `;

  return (
    <>
      <style>{priorityCardStyles}</style>
      <main id="security-hub-top">
      {/* HERO */}
      <section
        className="section hero"
        style={{
          paddingTop: "2.5rem",
          paddingBottom: "1.5rem",
        }}
      >
        <div className="eyebrow">SECURITY HUB</div>

        <h1>Your Security Hub.</h1>

        <p>
          Your personal security command centre. Check your security
          health, understand suspicious situations, practice safer
          decisions and get help when you need it.
        </p>
      </section>

      {/* EXPLORE THE PLATFORM */}
      <section
        className="section"
        style={{ paddingTop: "0.5rem", paddingBottom: "0.5rem" }}
      >
        <details className="security-explore">
          <summary>
            <span>Explore the Platform</span>
            <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
          </summary>

          <div className="security-explore-menu">
            {exploreLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="security-explore-link"
              >
                <span>{item.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </details>
      </section>

      {/* SECURITY SNAPSHOT */}
      <section
        className="section"
        style={{
          paddingTop: "1.5rem",
        }}
      >
        <div className="section-heading">
          <div>
            <div className="eyebrow">SECURITY SNAPSHOT</div>

            <h2>Your current security picture</h2>

            <p>
              Your Security Hub keeps your latest Security Health
              Check result available so you can see where you
              currently stand.
            </p>
          </div>
        </div>

        {/* REAL ASSESSMENT RESULT */}
        <div className="card">
          <div className="eyebrow">SECURITY HEALTH</div>

          {assessmentLoading ? (
            <p>Loading your latest assessment...</p>
          ) : assessment ? (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "#5f6f78",
                    }}
                  >
                    Your current security score
                  </p>

                  <h2
                    style={{
                      margin: "0.25rem 0 0",
                      fontSize: "clamp(2.5rem, 7vw, 4rem)",
                      lineHeight: 1,
                    }}
                  >
                    {assessment.score}/100
                  </h2>
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    fontWeight: 800,
                    color: scorePresentation?.color ?? "#0f4c5c",
                    background:
                      scorePresentation?.background ?? "#eef7f8",
                    border: `1px solid ${
                      scorePresentation?.border ?? "#b9dfe3"
                    }`,
                    borderRadius: "999px",
                    padding: "0.55rem 0.8rem",
                  }}
                >
                  <span aria-hidden="true">●</span>
                  {overallScoreStatus}
                </div>
              </div>

              <div
                aria-label={`Security score ${assessment.score} out of 100`}
                style={{
                  marginTop: "1.25rem",
                  height: "0.75rem",
                  background: "#e6edf0",
                  borderRadius: "999px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${overallScore}%`,
                    height: "100%",
                    background: scorePresentation?.color ?? "#2eaf63",
                    borderRadius: "999px",
                    transition: "width 300ms ease",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "1rem",
                  marginTop: "0.55rem",
                  fontSize: "0.85rem",
                  color: "#5f6f78",
                }}
              >
                <span>Security Health</span>
                <span>{overallScore}/100</span>
              </div>

              <p style={{ marginTop: "1.25rem" }}>
                <strong>
                  Security status: {derivedRiskLevel}
                </strong>
              </p>

              <div
                style={{
                  marginTop: "1.1rem",
                  padding: "0.9rem 1rem",
                  background:
                    scorePresentation?.background ?? "#eef7f8",
                  border: `1px solid ${
                    scorePresentation?.border ?? "#b9dfe3"
                  }`,
                  borderRadius: "0.5rem",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    marginBottom: "0.3rem",
                    color: scorePresentation?.color ?? "#0f4c5c",
                  }}
                >
                  Recommendation
                </strong>

                <p style={{ margin: 0 }}>
                  {riskMessage}
                </p>
              </div>

              <p
                style={{
                  marginTop: "0.75rem",
                  fontSize: "0.9rem",
                  color: "#5f6f78",
                }}
              >
                Last checked: {formatAssessmentDate(assessment.created_at)}
              </p>

              <div
                className="actions"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  className="button primary"
                  href="/assessment"
                >
                  Retake assessment
                </Link>

                <Link
                  className="button"
                  href="#security-areas"
                >
                  ↓ See security areas
                </Link>
              </div>
            </>
          ) : (
            <>
              <h3>No Security Health assessment yet</h3>

              <p>
                This account has not completed a Security Health
                Check yet. Your personal security score will appear
                here after you complete your first assessment.
              </p>

              <div className="actions">
                <Link
                  className="button primary"
                  href="/assessment"
                >
                  Take Security Health Check
                </Link>
              </div>
            </>
          )}
        </div>

        {/* IMPROVEMENT AREAS */}
        {assessment && (
          <section
            style={{
              marginTop: "1rem",
              padding: "1.25rem",
              border: "1px solid #d9e2e7",
              borderRadius: "0.75rem",
              background: "#ffffff",
            }}
          >
            <div className="eyebrow">IMPROVEMENT AREAS</div>

            <h2 style={{ marginTop: "0.35rem" }}>
              Where can you improve?
            </h2>

            {categoryResults.length === 0 ? (
              <div
                style={{
                  marginTop: "0.75rem",
                  padding: "1rem",
                  background: "#fff7e6",
                  border: "1px solid #ead39a",
                  borderRadius: "0.55rem",
                }}
              >
                <strong style={{ color: "#9a6700" }}>
                  Your area breakdown is not available for this assessment yet.
                </strong>
                <p style={{ margin: "0.35rem 0 0" }}>
                  This saved result contains the overall score but not the
                  individual question answers needed to identify your exact
                  improvement areas. Retake the assessment once to save the
                  detailed breakdown.
                </p>
              </div>
            ) : improvementCategories.length > 0 ? (
              <>
                <p>
                  These are the security areas where you scored below 80/100.
                  The lowest-scoring areas should come first.
                </p>

                <div
                  style={{
                    display: "grid",
                    gap: "0.75rem",
                    marginTop: "1rem",
                  }}
                >
                  {improvementCategories.map((category) => {
                    const presentation = getScorePresentation(category.score);
                    const progress = Math.max(0, Math.min(100, category.score));

                    return (
                      <div
                        key={category.title}
                        style={{
                          padding: "1rem",
                          border: `1px solid ${presentation.border}`,
                          background: "#ffffff",
                          borderRadius: "0.65rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "1rem",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.7rem",
                            }}
                          >
                            <span style={{ fontSize: "1.35rem" }}>
                              {(() => {
  const Icon = category.icon;

  return (
    <Icon
      size={17}
      strokeWidth={1.9}
      aria-hidden="true"
    />
  );
})()}
                            </span>
                            <div>
                              <strong>{category.title}</strong>
                              <div
                                style={{
                                  marginTop: "0.2rem",
                                  fontSize: "0.9rem",
                                  color: presentation.color,
                                  fontWeight: 700,
                                }}
                              >
                                {presentation.status}
                              </div>
                            </div>
                          </div>

                          <strong
                            style={{
                              color: presentation.color,
                              whiteSpace: "nowrap",
                              fontSize: "1.05rem",
                            }}
                          >
                            {category.score}/100
                          </strong>
                        </div>

                        <div
                          style={{
                            marginTop: "0.8rem",
                            height: "8px",
                            background: "#e8eef1",
                            borderRadius: "999px",
                            overflow: "hidden",
                          }}
                          aria-label={`${category.title} score ${category.score} out of 100`}
                        >
                          <div
                            style={{
                              width: `${progress}%`,
                              height: "100%",
                              background: "#2eae63",
                              borderRadius: "999px",
                            }}
                          />
                        </div>

                        <p
                          style={{
                            margin: "0.65rem 0 0",
                            fontSize: "0.9rem",
                            color: "#5f6f78",
                          }}
                        >
                          {category.advice}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: "1rem",
                    padding: "1rem",
                    background:
                      priorityCategories.length > 0
                        ? "#fff7e6"
                        : "#edf8f1",
                    border:
                      priorityCategories.length > 0
                        ? "1px solid #ead39a"
                        : "1px solid #a9d9bc",
                    borderRadius: "0.65rem",
                  }}
                >
                  <strong
                    style={{
                      color:
                        priorityCategories.length > 0
                          ? "#9a6700"
                          : "#177245",
                    }}
                  >
                    {priorityCategories.length > 0
                      ? `Your priority areas (${priorityCategories.length})`
                      : "No priority areas right now."}
                  </strong>

                  {priorityCategories.length > 0 ? (
                    <>
                      <p style={{ margin: "0.35rem 0 0" }}>
                        These areas scored below 60/100. Work through them from
                        the lowest score upward. <strong>View any area to see its
                        action plan</strong> and why it matters, what to do now
                        and where to continue.
                      </p>

                      <div
                        style={{
                          display: "grid",
                          gap: "0.65rem",
                          marginTop: "0.9rem",
                        }}
                      >
                        {priorityCategories.map((category, index) => {
                          const CategoryIcon = category.icon;
                          const presentation = getScorePresentation(category.score);
                          const progress = Math.max(0, Math.min(100, category.score));

                          return (
                            <details
                              key={category.title}
                              className="security-priority-card"
                              style={{
                                background: "#ffffff",
                                border: `1px solid ${presentation.border}`,
                                borderRadius: "0.6rem",
                                overflow: "hidden",
                              }}
                            >
                              <summary
                                style={{
                                  cursor: "pointer",
                                  listStyle: "none",
                                  padding: "0.75rem",
                                  transition:
                                    "background-color 160ms ease, box-shadow 160ms ease",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: "1rem",
                                  }}
                                >
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "0.55rem",
                                      minWidth: 0,
                                    }}
                                  >
                                    <span
                                      style={{
                                        minWidth: "1.5rem",
                                        fontWeight: 800,
                                        color: "#9a6700",
                                      }}
                                    >
                                      {index + 1}.
                                    </span>
                                    <span
                                      style={{
                                        width: "2rem",
                                        height: "2rem",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: "0.45rem",
                                        background: presentation.background,
                                        color: presentation.color,
                                        flexShrink: 0,
                                      }}
                                    >
                                      <CategoryIcon
                                        size={17}
                                        strokeWidth={1.9}
                                        aria-hidden="true"
                                      />
                                    </span>
                                    <div style={{ minWidth: 0 }}>
                                      <strong>{category.title}</strong>
                                      <div
                                        style={{
                                          marginTop: "0.15rem",
                                          color: presentation.color,
                                          fontSize: "0.82rem",
                                          fontWeight: 700,
                                        }}
                                      >
                                        Priority area · View action plan
                                      </div>
                                    </div>
                                  </div>

                                  <div
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      flexShrink: 0,
                                    }}
                                  >
                                    <strong
                                      style={{
                                        color: presentation.color,
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {category.score}/100
                                    </strong>

                                    <ChevronDown
                                      className="security-priority-chevron"
                                      size={20}
                                      strokeWidth={2}
                                      aria-hidden="true"
                                    />
                                  </div>
                                </div>

                                <div
                                  style={{
                                    marginTop: "0.65rem",
                                    height: "7px",
                                    background: "#e8eef1",
                                    borderRadius: "999px",
                                    overflow: "hidden",
                                  }}
                                  aria-label={`${category.title} score ${category.score} out of 100`}
                                >
                                  <div
                                    style={{
                                      width: `${progress}%`,
                                      height: "100%",
                                      background: presentation.color,
                                      borderRadius: "999px",
                                    }}
                                  />
                                </div>
                              </summary>

                              <div
                                style={{
                                  padding: "0 0.9rem 1rem",
                                  borderTop: "1px solid #edf1f3",
                                }}
                              >
                                <div
                                  style={{
                                    marginTop: "0.9rem",
                                    padding: "0.85rem 0.9rem",
                                    background: "#f7fafb",
                                    borderRadius: "0.5rem",
                                  }}
                                >
                                  <strong style={{ display: "block", marginBottom: "0.3rem" }}>
                                    What this means
                                  </strong>
                                  <p style={{ margin: 0, color: "#4f626c" }}>
                                    {category.advice}
                                  </p>
                                </div>

                                <div
                                  style={{
                                    marginTop: "0.8rem",
                                    padding: "0.85rem 0.9rem",
                                    border: "1px solid #d9e2e7",
                                    borderRadius: "0.5rem",
                                  }}
                                >
                                  <strong style={{ display: "block", marginBottom: "0.3rem" }}>
                                    Why it matters
                                  </strong>
                                  <p style={{ margin: 0, color: "#4f626c" }}>
                                    {category.whyItMatters}
                                  </p>
                                </div>

                                <div style={{ marginTop: "0.8rem" }}>
                                  <strong style={{ display: "block", marginBottom: "0.45rem" }}>
                                    What to do now
                                  </strong>
                                  <ol
                                    style={{
                                      margin: 0,
                                      paddingLeft: "1.2rem",
                                      color: "#4f626c",
                                    }}
                                  >
                                    {category.actions.map((action) => (
                                      <li key={action} style={{ marginBottom: "0.45rem" }}>
                                        {action}
                                      </li>
                                    ))}
                                  </ol>
                                </div>

                                <div
                                  style={{
                                    marginTop: "0.85rem",
                                    padding: "0.85rem 0.9rem",
                                    background: presentation.background,
                                    border: `1px solid ${presentation.border}`,
                                    borderRadius: "0.5rem",
                                  }}
                                >
                                  <strong
                                    style={{
                                      display: "block",
                                      marginBottom: "0.3rem",
                                      color: presentation.color,
                                    }}
                                  >
                                    Your recommended first step
                                  </strong>
                                  <p style={{ margin: 0 }}>
                                    {category.nextStep}
                                  </p>
                                </div>

                                <div
                                  className="actions"
                                  style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "0.6rem",
                                    marginTop: "0.9rem",
                                  }}
                                >
                                  <Link
                                    className="button primary"
                                    href={category.nextHref}
                                  >
                                    {category.nextHref === "/assessment"
                                      ? "Review assessment"
                                      : category.nextHref === "/simulations"
                                        ? "Practice this area"
                                        : category.nextHref === "/emergency"
                                          ? "Open recovery guidance"
                                          : category.nextHref === "/crypto"
                                            ? "Open crypto security"
                                            : "Learn how to improve"}
                                  </Link>

                                  <Link className="button" href="/assessment">
                                    Reassess my security
                                  </Link>

                                  <Link className="button" href="/consultancy">
                                    Get human help
                                  </Link>
                                </div>
                              </div>
                            </details>
                          );
                        })}
                      </div>

                      {improvementCategories.length >
                        priorityCategories.length && (
                        <p
                          style={{
                            margin: "0.8rem 0 0",
                            color: "#5f6f78",
                            fontSize: "0.9rem",
                          }}
                        >
                          You also have{" "}
                          {improvementCategories.length - priorityCategories.length}{" "}
                          area
                          {improvementCategories.length - priorityCategories.length === 1
                            ? ""
                            : "s"}{" "}
                          in the 60–79/100 range that still need attention. These
                          remain visible below so you can strengthen them after
                          your priority areas.
                        </p>
                      )}
                    </>
                  ) : (
                    <p style={{ margin: "0.35rem 0 0" }}>
                      No applicable security area is currently below 60/100.
                      Continue strengthening any areas below 80/100 until they
                      reach Strong.
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div
                style={{
                  marginTop: "0.75rem",
                  padding: "1rem",
                  background: "#edf8f1",
                  border: "1px solid #a9d9bc",
                  borderRadius: "0.55rem",
                }}
              >
                <strong style={{ color: "#177245" }}>
                  Excellent — all applicable security areas are Strong.
                </strong>
                <p style={{ margin: "0.35rem 0 0" }}>
                  Every applicable area scored 80/100 or above. Keep
                  maintaining these habits and continue improving over time.
                </p>
              </div>
            )}
          </section>

        )}

        {/* ASSESSMENT PROGRESS */}
        {assessment && assessmentHistory.length > 0 && (
          <div
            className="card"
            style={{ marginTop: "1rem" }}
          >
            <div className="eyebrow">SECURITY PROGRESS</div>

            <h2>Your assessment progress</h2>

            <p>
              Your recent Security Health Check results are saved
              here so you can see whether your security habits are
              improving over time.
            </p>

            {scoreChange !== null && (
              <div
                style={{
                  marginTop: "1rem",
                  marginBottom: "1.25rem",
                  padding: "1rem 1.1rem",
                  background: "#eef7f8",
                  border: "1px solid #b9dfe3",
                  borderRadius: "0.5rem",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    marginBottom: "0.35rem",
                    color: "#0f4c5c",
                  }}
                >
                  Since your previous assessment
                </strong>

                <span>
                  {scoreChange > 0 ? "+" : ""}
                  {scoreChange} points
                </span>

                <p
                  style={{
                    margin: "0.4rem 0 0",
                  }}
                >
                  {progressMessage}
                </p>
              </div>
            )}

            {scoreChange === null && (
              <p>
                <strong>{progressMessage}</strong>
              </p>
            )}

            <div
              style={{
                overflowX: "auto",
                marginTop: "1.25rem",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "560px",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom:
                          "1px solid #d9e2e7",
                      }}
                    >
                      Date
                    </th>

                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom:
                          "1px solid #d9e2e7",
                      }}
                    >
                      Score
                    </th>

                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom:
                          "1px solid #d9e2e7",
                      }}
                    >
                      Risk
                    </th>

                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom:
                          "1px solid #d9e2e7",
                      }}
                    >
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {assessmentHistory.map(
                    (item, index) => (
                      <tr key={item.id}>
                        <td
                          style={{
                            padding: "0.75rem",
                            borderBottom:
                              "1px solid #edf1f3",
                          }}
                        >
                          {formatAssessmentDate(
                            item.created_at,
                          )}
                        </td>

                        <td
                          style={{
                            padding: "0.75rem",
                            borderBottom:
                              "1px solid #edf1f3",
                            fontWeight: 700,
                          }}
                        >
                          {item.score}/100
                        </td>

                        <td
                          style={{
                            padding: "0.75rem",
                            borderBottom:
                              "1px solid #edf1f3",
                          }}
                        >
                          {getScorePresentation(item.score).status}
                        </td>

                        <td
                          style={{
                            padding: "0.75rem",
                            borderBottom:
                              "1px solid #edf1f3",
                            fontWeight:
                              index === 0 ? 700 : 400,
                            color:
                              index === 0
                                ? "#0f4c5c"
                                : "inherit",
                          }}
                        >
                          {index === 0
                            ? "Current"
                            : "Previous"}
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>

            {assessmentHistory.length >= 2 && (
              <p
                style={{
                  marginTop: "1rem",
                  fontSize: "0.9rem",
                  color: "#5f6f78",
                }}
              >
                Your latest result is shown first. Retake the
                assessment after working on your priority areas
                to measure your progress.
              </p>
            )}
          </div>
        )}

        {/* SECURITY CATEGORIES */}
        {assessment && categoryResults.length > 0 && (
          <>
            <div
              className="section-heading"
              id="security-areas"
              style={{ marginTop: "2rem" }}
            >
              <div>
                <div className="eyebrow">
                  SECURITY AREAS
                </div>

                <h2>Your full security area breakdown</h2>

                <p>
                  These category scores are calculated from the
                  questions you answered in your latest assessment.
                  "Not applicable" answers are excluded from scoring.
                  Areas with no applicable answers are not shown.
                </p>
              </div>
            </div>

            <div className="grid">
              {categoryResults.map((category) => {
                const CategoryIcon = category.icon;
                const presentation = getScorePresentation(category.score);

                return (
                  <div
                    className="card"
                    key={category.title}
                    style={{
                      borderTop: `4px solid ${presentation.color}`,
                    }}
                  >
                    <div
                      style={{
                        width: "3rem",
                        height: "3rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "0.7rem",
                        background: presentation.background,
                        color: presentation.color,
                        marginBottom: "1rem",
                      }}
                    >
                      <CategoryIcon
                        size={25}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <h3>{category.title}</h3>

                    <h2>{category.score}/100</h2>

                    <strong
                      style={{
                        display: "inline-block",
                        marginBottom: "0.75rem",
                        color: presentation.color,
                        background: presentation.background,
                        border: `1px solid ${presentation.border}`,
                        borderRadius: "999px",
                        padding: "0.3rem 0.55rem",
                      }}
                    >
                      {category.status}
                    </strong>

                    <p>{category.advice}</p>

                    <p
                      style={{
                        marginTop: "0.75rem",
                        fontSize: "0.9rem",
                      }}
                    >
                      <strong>Next step:</strong> {category.nextStep}
                    </p>
                  </div>
                );
              })}
            </div>

          </>
        )}

        {assessment &&
          !assessmentLoading &&
          assessmentAnswers.length > 0 &&
          categoryResults.length === 0 && (
            <div
              className="card"
              style={{ marginTop: "1rem" }}
            >
              <div className="eyebrow">SECURITY AREAS</div>
              <h2>We need another assessment response</h2>
              <p>
                Your latest assessment was found, but none of its answers
                could currently be mapped to a scored security area. Retake
                the assessment to refresh the category breakdown.
              </p>
              <div className="actions">
                <Link className="button primary" href="/assessment">
                  Retake assessment
                </Link>
              </div>
            </div>
          )}

        {/* INCIDENT TRACKING */}
        <div
          style={{
            marginTop: "2.25rem",
            marginBottom: "0.9rem",
          }}
        >
          <div className="eyebrow">INCIDENT TRACKING</div>

          <h2 style={{ marginTop: "0.35rem" }}>
            Track your security incidents below.
          </h2>

          <p style={{ marginTop: "0.45rem" }}>
            Your incident records will appear here as the incident-tracking
            system is finalized and connected to your Security Hub.
          </p>
        </div>

        <div className="grid">
          {snapshotItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                className="card"
                href={item.href}
                key={item.title}
                style={{
                  borderTop: "4px solid #0b4f71",
                }}
              >
                <div
                  style={{
                    width: "3rem",
                    height: "3rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "0.7rem",
                    background: "#eef7f8",
                    color: "#0b4f71",
                    marginBottom: "1rem",
                  }}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <h3>{item.title}</h3>

                <strong
                  style={{
                    display: "block",
                    marginBottom: "0.75rem",
                    color: "#0b4f71",
                  }}
                >
                  {item.status}
                </strong>

                <p>{item.description}</p>

                <span className="button">
                  {item.label} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECURE YOUR ACCOUNTS */}
      <section className="section">
        <div
          className="card"
          style={{
            borderTop: "4px solid #0b4f71",
            background: "#f8fbfc",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: "3.5rem",
                height: "3.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "0.8rem",
                background: "#eef7f8",
                color: "#0b4f71",
                flexShrink: 0,
              }}
            >
              <LockKeyhole
                size={29}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <div style={{ flex: 1, minWidth: "240px" }}>
              <div className="eyebrow">PROTECT WHAT MATTERS</div>

              <h2 style={{ marginTop: "0.35rem" }}>
                Secure Your Accounts
              </h2>

              <p>
                Work through practical, step-by-step security guidance for
                the accounts and services you use every day — including
                banking, crypto and Web3, password managers and cloud storage.
              </p>

              <div className="actions">
                <Link
                  className="button primary"
                  href="/secure-accounts"
                >
                  Secure my accounts
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">START HERE</div>

            <h2>What do you need right now?</h2>

            <p>
              Choose the tool that best matches what you are
              trying to understand, prevent or resolve.
            </p>
          </div>
        </div>

        <div className="grid">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                className="card"
                href={tool.href}
                key={tool.href}
                style={{
                  position: "relative",
                  borderTop: tool.featured
                    ? "4px solid #0b4f71"
                    : undefined,
                }}
              >
                {tool.featured && (
                  <div
                    style={{
                      position: "absolute",
                      top: "0.9rem",
                      right: "0.9rem",
                      padding: "0.3rem 0.55rem",
                      borderRadius: "999px",
                      background: "#eef7f8",
                      color: "#0b4f71",
                      border: "1px solid #b9dfe3",
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                    }}
                  >
                    START HERE
                  </div>
                )}

                <div
                  style={{
                    width: "3rem",
                    height: "3rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "0.7rem",
                    background: tool.featured
                      ? "#eef7f8"
                      : "#f4f7f8",
                    color: "#0b4f71",
                    marginBottom: "1rem",
                  }}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <h3>{tool.title}</h3>

                <p>{tool.description}</p>

                <span className="button">
                  {tool.label}
                  <span aria-hidden="true"> →</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SIMPLE RULE + SUPPORT */}
      <section className="section two">
        <div className="card">
          <div className="eyebrow">A SIMPLE RULE</div>

          <h2>Pause before you act.</h2>

          <p>
            When something feels urgent, unusual or confusing,
            stop and verify before sending money, sharing
            information, entering credentials or approving a
            request.
          </p>

          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </div>

        <div className="card">
          <div className="eyebrow">NEED MORE HELP?</div>

          <h2>Use the right level of support.</h2>

          <p>
            Start with the self-service tools when you can. If
            something has already gone wrong or the situation
            needs human review, use the emergency or consultancy
            options.
          </p>

          <div className="actions">
            <Link
              className="button"
              href="/emergency"
            >
              Emergency help
            </Link>

            <Link
              className="button primary"
              href="/consultancy"
            >
              Human assistance
            </Link>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}