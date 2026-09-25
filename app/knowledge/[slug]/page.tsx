import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { Explain } from "@/components/ui";

// Knowledge articles are backed by live Supabase content. Do not cache a 404 before an article is published or renamed.
export const dynamic = "force-dynamic";

type Article = {
  slug: string;
  title: string;
  category: string | null;
  content: string | null;
  locale: string | null;
};

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

function renderLessonContent(content: string): ReactNode[] {
  const blocks = content
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const output: ReactNode[] = [];

  let index = 0;

  while (index < blocks.length) {
    const block = blocks[index];

    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const firstLine = lines[0] || "";
    const lower = firstLine.toLowerCase();

    /* =====================================================
       COMPARISON BLOCKS
       ===================================================== */

    if (
      /^(without|with)\s+.+:$/i.test(firstLine) &&
      index + 1 < blocks.length
    ) {
      const comparisonBlocks = [block];

      let nextIndex = index + 1;

      while (nextIndex < blocks.length) {
        const nextLines = blocks[nextIndex]
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        const nextFirstLine = nextLines[0] || "";

        if (/^(without|with)\s+.+:$/i.test(nextFirstLine)) {
          comparisonBlocks.push(blocks[nextIndex]);
          nextIndex++;
        } else {
          break;
        }
      }

      if (comparisonBlocks.length >= 2) {
        output.push(
          <div className="lesson-comparison" key={`comparison-${index}`}>
            {comparisonBlocks.map((comparisonBlock, comparisonIndex) => {
              const comparisonLines = comparisonBlock
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean);

              const label = comparisonLines[0].replace(/:$/, "");
              const values = comparisonLines.slice(1);

              return (
                <div
                  className="lesson-comparison-card"
                  key={comparisonIndex}
                >
                  <div className="lesson-comparison-label">
                    {label}
                  </div>

                  {values.map((value, valueIndex) => (
                    <div
                      className="lesson-comparison-value"
                      key={valueIndex}
                    >
                      {value.includes("→") || value.includes("->") ? (
                        <span>{value}</span>
                      ) : (
                        <strong>{value}</strong>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        );

        index = nextIndex;
        continue;
      }
    }

    /* =====================================================
       NUMBERED MAJOR SECTIONS
       Example: 6. WHY MFA IS IMPORTANT
       ===================================================== */

    if (
      lines.length === 1 &&
      /^\d+\.\s+.+/.test(firstLine)
    ) {
      output.push(
        <h3
          className="lesson-numbered-heading"
          key={`number-${index}`}
        >
          {firstLine}
        </h3>
      );

      index++;
      continue;
    }

    /* =====================================================
       ALL-CAPS HEADINGS
       Example: MFA: WHAT DOES IT MEAN?
       ===================================================== */

    if (
      lines.length === 1 &&
      firstLine.length > 3 &&
      firstLine === firstLine.toUpperCase() &&
      /[A-Z]/.test(firstLine)
    ) {
      output.push(
        <h3
          className="lesson-heading"
          key={`heading-${index}`}
        >
          {firstLine}
        </h3>
      );

      index++;
      continue;
    }

    /* =====================================================
       SECURITY WARNING
       ===================================================== */

    if (
      lower.startsWith("warning:") ||
      lower.startsWith("important:") ||
      lower.startsWith("security warning:")
    ) {
      output.push(
        <div
          className="lesson-alert lesson-alert-warning"
          key={`warning-${index}`}
        >
          <span className="lesson-alert-label">
            SECURITY WARNING
          </span>

          <strong>
            {firstLine.replace(/^.*?:\s*/, "")}
          </strong>

          {lines.slice(1).map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       KEY TAKEAWAY
       ===================================================== */

    if (
      lower.startsWith("key point:") ||
      lower.startsWith("key takeaway:") ||
      lower.startsWith("remember:")
    ) {
      output.push(
        <div
          className="lesson-alert lesson-alert-key"
          key={`key-${index}`}
        >
          <span className="lesson-alert-label">
            KEY TAKEAWAY
          </span>

          <strong>
            {firstLine.replace(/^.*?:\s*/, "")}
          </strong>

          {lines.slice(1).map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       EXAMPLES
       ===================================================== */

    if (
      lower === "for example:" ||
      lower.startsWith("example:")
    ) {
      output.push(
        <div
          className="lesson-example"
          key={`example-${index}`}
        >
          <span className="lesson-example-label">
            EXAMPLE
          </span>

          {lines.map((line, lineIndex) => (
            <p key={lineIndex}>
              {lineIndex === 0
                ? line.replace(/^.*?:\s*/, "")
                : line}
            </p>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       SIMPLE TERMS
       ===================================================== */

    if (
      lower === "in simple terms:" ||
      lower === "in simple terms"
    ) {
      output.push(
        <div
          className="lesson-simple"
          key={`simple-${index}`}
        >
          <span className="lesson-simple-label">
            IN SIMPLE TERMS
          </span>

          {lines.slice(1).map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       PRACTICAL ACTION
       ===================================================== */

    if (
      lower.startsWith("what to do:") ||
      lower.startsWith("what you should do:") ||
      lower.startsWith("what to do next:")
    ) {
      output.push(
        <div
          className="lesson-action"
          key={`action-${index}`}
        >
          <span className="lesson-action-label">
            WHAT TO DO
          </span>

          <strong>
            {firstLine.replace(/^.*?:\s*/, "")}
          </strong>

          {lines.slice(1).map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       SECURITY PRINCIPLE
       ===================================================== */

    if (
      lower.startsWith("security principle:") ||
      lower.startsWith("the security principle:")
    ) {
      output.push(
        <div
          className="lesson-principle"
          key={`principle-${index}`}
        >
          <span>SECURITY PRINCIPLE</span>

          <strong>
            {firstLine.replace(/^.*?:\s*/, "")}
          </strong>

          {lines.slice(1).map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       FLOW / PROCESS
       ===================================================== */

    if (
      lines.length <= 5 &&
      lines.some(
        (line) =>
          line.includes("→") ||
          line.includes("->")
      )
    ) {
      output.push(
        <div
          className="lesson-flow"
          key={`flow-${index}`}
        >
          {lines.map((line, lineIndex) => (
            <div
              className="lesson-flow-line"
              key={lineIndex}
            >
              {line}
            </div>
          ))}
        </div>
      );

      index++;
      continue;
    }

    /* =====================================================
       BULLET LISTS
       Examples:
       • First point
       • Second point
       • Third point

       Also supports:
       - First point
       - Second point
       * Third point
       ===================================================== */

    const bulletLines = lines.filter((line) =>
      /^[•●▪◦*-]\s+/.test(line)
    );

    if (
      bulletLines.length === lines.length &&
      bulletLines.length > 0
    ) {
      output.push(
        <ul
          className="lesson-list"
          key={`bullets-${index}`}
        >
          {lines.map((line, lineIndex) => (
            <li key={lineIndex}>
              {line.replace(/^[•●▪◦*-]\s+/, "").trim()}
            </li>
          ))}
        </ul>
      );

      index++;
      continue;
    }

    /* =====================================================
       NUMBERED LISTS
       Examples:
       1. First point
       2. Second point
       3. Third point

       Also supports:
       1) First point
       2) Second point
       ===================================================== */

    const numberedLines = lines.filter((line) =>
      /^\d+[.)]\s+/.test(line)
    );

    if (
      numberedLines.length === lines.length &&
      numberedLines.length > 0
    ) {
      output.push(
        <ol
          className="lesson-list"
          key={`numbered-list-${index}`}
        >
          {lines.map((line, lineIndex) => (
            <li key={lineIndex}>
              {line.replace(/^\d+[.)]\s+/, "").trim()}
            </li>
          ))}
        </ol>
      );

      index++;
      continue;
    }

    /* =====================================================
       MIXED CONTENT BLOCKS
       Handles a paragraph followed by bullets or numbers
       without collapsing the list into the paragraph.
       ===================================================== */

    const hasBullet = lines.some((line) =>
      /^[•●▪◦*-]\s+/.test(line)
    );

    const hasNumbered = lines.some((line) =>
      /^\d+[.)]\s+/.test(line)
    );

    if (hasBullet || hasNumbered) {
      let currentParagraph: string[] = [];
      let currentListType: "bullet" | "numbered" | null = null;
      let currentList: string[] = [];

      const flushParagraph = () => {
        if (currentParagraph.length === 0) return;

        output.push(
          <p
            className="lesson-paragraph"
            key={`mixed-p-${index}-${output.length}`}
          >
            {currentParagraph.join(" ")}
          </p>
        );

        currentParagraph = [];
      };

      const flushList = () => {
        if (currentList.length === 0 || !currentListType) return;

        if (currentListType === "bullet") {
          output.push(
            <ul
              className="lesson-list"
              key={`mixed-ul-${index}-${output.length}`}
            >
              {currentList.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          );
        } else {
          output.push(
            <ol
              className="lesson-list"
              key={`mixed-ol-${index}-${output.length}`}
            >
              {currentList.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ol>
          );
        }

        currentList = [];
        currentListType = null;
      };

      for (const line of lines) {
        const isBullet = /^[•●▪◦*-]\s+/.test(line);
        const isNumbered = /^\d+[.)]\s+/.test(line);

        if (isBullet) {
          flushParagraph();

          if (currentListType !== "bullet") {
            flushList();
            currentListType = "bullet";
          }

          currentList.push(
            line.replace(/^[•●▪◦*-]\s+/, "").trim()
          );

          continue;
        }

        if (isNumbered) {
          flushParagraph();

          if (currentListType !== "numbered") {
            flushList();
            currentListType = "numbered";
          }

          currentList.push(
            line.replace(/^\d+[.)]\s+/, "").trim()
          );

          continue;
        }

        flushList();
        currentParagraph.push(line);
      }

      flushParagraph();
      flushList();

      index++;
      continue;
    }

    /* =====================================================
       SHORT SUBHEADINGS
       ===================================================== */

    if (
      lines.length === 1 &&
      firstLine.length < 90 &&
      firstLine.endsWith(":")
    ) {
      output.push(
        <h4
          className="lesson-subheading"
          key={`subheading-${index}`}
        >
          {firstLine}
        </h4>
      );

      index++;
      continue;
    }

    /* =====================================================
       SHORT CONCEPTUAL STATEMENTS
       ===================================================== */

    if (
      lines.length === 1 &&
      firstLine.length < 120 &&
      !firstLine.endsWith(".") &&
      !firstLine.endsWith("?") &&
      !firstLine.endsWith("!")
    ) {
      output.push(
        <p
          className="lesson-emphasis"
          key={`emphasis-${index}`}
        >
          {firstLine}
        </p>
      );

      index++;
      continue;
    }

    /* =====================================================
       NORMAL PARAGRAPHS
       ===================================================== */

    output.push(
      <p
        className="lesson-paragraph"
        key={`paragraph-${index}`}
      >
        {lines.join(" ")}
      </p>
    );

    index++;
  }

  return output;
}

function replaceRecoveryPhraseExamples(content: string, slug: string): string {
  if (slug !== "crypto-recovery-phrase") return content;

  const example12 =
    "green mad pet galaxy egg matter matrix prison refuse sense ordinary yellow";

  const example24 =
    "green under success good symbol another shed magic wrap hammer bulb intact\n" +
    "gadget divorce twin tonight reason outdoor destroy simple truth cigar social volcano";

  const placeholder12 = Array.from({ length: 12 }, (_, index) =>
    `\\[WORD ${String(index + 1).padStart(2, "0")}\\]`
  ).join("\\s+");

  const placeholder24 = Array.from({ length: 24 }, (_, index) =>
    `\\[WORD ${String(index + 1).padStart(2, "0")}\\]`
  ).join("\\s+");

  return content
    .replace(new RegExp(placeholder24, "g"), example24)
    .replace(new RegExp(placeholder12, "g"), example12);
}

export default async function KnowledgeArticle({ params }: Props) {
  const { slug } = await params;

  if (!supabase) {
    notFound();
  }

  const { data, error } = await supabase
    .from("knowledge_articles")
    .select("slug,title,category,content,locale")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("Knowledge article error:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    notFound();
  }

  if (!data) {
    notFound();
  }

  const article = data as Article;
  const content = replaceRecoveryPhraseExamples(String(article.content || "").trim(), slug);
  const verificationGuideHref =
    slug === "crypto-recovery-phrase"
      ? "/verify/crypto-recovery-phrase"
      : null;

  return (
    <main>
      {/* ARTICLE HEADER */}
      <section className="section narrow knowledge-article-header">
        <Link
          href="/knowledge"
          className="button secondary knowledge-back-link"
        >
          ← Back to Knowledge Center
        </Link>

        <div className="knowledge-article-heading">
          <small className="knowledge-label">
            KNOWLEDGE CENTER
          </small>

          <h1>{article.title}</h1>

          <div className="knowledge-meta">
            {article.category && (
              <span className="knowledge-tag">
                {article.category}
              </span>
            )}

            {article.locale && (
              <span className="knowledge-tag">
                {article.locale}
              </span>
            )}
          </div>
        </div>

        {/* INTRODUCTION */}
        <div className="knowledge-introduction">
          <div className="knowledge-introduction-label">
            BEFORE YOU BEGIN
          </div>

          <h2>
            Understand the issue before you decide what to do.
          </h2>

          <p>
            This lesson is designed to explain the subject in practical
            terms so that you can understand not only what the risk is,
            but why it matters, how it can appear in real situations and
            what you can do to reduce your exposure.
          </p>

          <p>
            Read the explanation carefully before acting on a suspicious
            message, request, transaction, account notification or other
            security-related situation.
          </p>
        </div>
      </section>

      {/* FULL LESSON */}
      <section className="section narrow knowledge-lesson-section">
        <div className="knowledge-section-heading">
          <small>FULL LESSON</small>

          <h2>Understanding the subject</h2>

          <p>
            Take your time with this explanation. The goal is not simply
            to recognise a warning sign, but to understand what is
            happening and make a safer decision when you encounter it.
          </p>
        </div>

        <article className="knowledge-lesson">
          {content ? (
            renderLessonContent(content)
          ) : (
            <p className="lesson-paragraph">
              This lesson does not have any published content yet.
            </p>
          )}
        </article>
      </section>

      {/* APPLY WHAT YOU LEARNED */}
      <section className="section narrow knowledge-application">
        <div className="knowledge-application-heading">
          <small>APPLY WHAT YOU LEARNED</small>

          <h2>
            Turn understanding into a security habit.
          </h2>

          <p>
            Knowing the definition is only the beginning. The real value
            of cybersecurity education is being able to recognise the
            situation and make a safer decision when it happens to you.
          </p>
        </div>

        <Explain term="How should you use what you learned?">
          <p>
            Understanding a cybersecurity concept is useful only when it
            changes how you make decisions. When you encounter a similar
            situation in real life, slow down and identify what is being
            requested before you respond.
          </p>

          <p>
            Ask yourself who is making the request, what they are asking
            you to do, what information or access is involved, and whether
            the request can be independently verified.
          </p>

          <p>
            Do not allow urgency, fear, authority, familiarity or the
            promise of a reward to replace independent verification.
          </p>
        </Explain>

        <Explain term="What if I still do not understand something?">
          <p>
            Cybersecurity concepts can sometimes involve technical terms
            or situations that are difficult to interpret from a single
            lesson. If something is unclear, do not guess when the
            decision could affect your money, identity, account access,
            device or sensitive information.
          </p>

          <p>
            You can seek further guidance through the consultancy
            channel. Explain the situation clearly, but never include
            passwords, OTPs, PINs, recovery phrases, private keys or
            other authentication secrets.
          </p>

          <p>
            <Link
              href="/consultancy"
              className="button primary knowledge-consultancy-link"
            >
              Use the consultancy form →
            </Link>
          </p>
        </Explain>

        <div className="knowledge-final-rule">
          <span>THE VERIFY BEFORE YOU TRUST PRINCIPLE</span>

          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            A convincing message, familiar name, professional appearance
            or urgent request is not proof of legitimacy. Verify the
            important facts independently before taking an action that
            could be difficult to reverse.
          </p>
        </div>

        {verificationGuideHref && (
          <div className="knowledge-verification-cta">
            <div>
              <small>STRUCTURED VERIFICATION GUIDE</small>
              <h3>Ready to apply this lesson?</h3>
              <p>
                Work through the recovery-phrase verification guide with
                practical checks and real-world examples. Never enter your
                actual recovery phrase into the guide.
              </p>
            </div>

            <Link
              href={verificationGuideHref}
              className="button primary"
            >
              Open Verification Guide →
            </Link>
          </div>
        )}

        <div className="knowledge-continue">
          <Link href="/learn" className="button secondary">
            ← Continue learning
          </Link>

          <Link href="/knowledge" className="button primary">
            Browse Knowledge Center →
          </Link>
        </div>
      </section>
    </main>
  );
}