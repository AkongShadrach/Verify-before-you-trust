import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Explain } from "@/components/ui";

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

  return (
    <main>
      <section className="section narrow">
        <Link href="/knowledge">← Back to Knowledge Center</Link>

        <div style={{ marginTop: "2rem" }}>
          <small>KNOWLEDGE CENTER</small>

          <h1>{article.title}</h1>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              margin: "1rem 0 2rem",
            }}
          >
            {article.category && (
              <small>{article.category}</small>
            )}

            {article.locale && (
              <small>{article.locale}</small>
            )}
          </div>

          <article className="result">
            <div
              style={{
                whiteSpace: "pre-wrap",
                lineHeight: 1.8,
              }}
            >
              {article.content || "This article does not have any content yet."}
            </div>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <Explain term="What should I do with what I learned?">
          <p>
            Knowledge is most useful when it becomes a repeatable security
            habit. Apply the principle to real situations, verify important
            requests independently and slow down before taking a high-impact
            action.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </Explain>

        <div style={{ marginTop: "1.5rem" }}>
          <Link href="/learn">← Continue learning</Link>
        </div>
      </section>
    </main>
  );
}