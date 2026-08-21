import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Hero, Card } from "@/components/ui";

type Article = {
  slug: string;
  title: string;
  category: string | null;
  content: string | null;
  locale: string | null;
};

export default async function Knowledge() {
  let articles: Article[] = [];

  if (supabase) {
    const { data, error } = await supabase
      .from("knowledge_articles")
      .select("slug,title,category,content,locale")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      console.error("Knowledge articles error:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
    } else {
      articles = data ?? [];
    }
  }

  return (
    <main>
      <Hero
        eyebrow="KNOWLEDGE CENTER"
        title="Understand the why—not just the warning."
      >
        Explore practical cybersecurity lessons designed to turn the principles of
  VERIFY BEFORE YOU TRUST into safer everyday decisions.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Learn the principle. Understand the risk. Apply the habit.</strong>

          <p>
            The Knowledge Center turns cybersecurity concepts into
            plain-language lessons that can be applied to everyday situations.
          </p>

          <p>
            Use these articles together with the Assessment, Simulations and
            Security Tools to move from learning to practical action.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>KNOWLEDGE LIBRARY</small>

          <h2>Explore the lessons</h2>

          <p>
            Browse published articles covering practical security concepts and
            situations.
          </p>
        </div>

        {articles.length > 0 ? (
          <div className="grid">
            {articles.map((article) => (
              <Card
                title={article.title}
                href={`/knowledge/${article.slug}`}
                key={article.slug}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                    marginBottom: "0.75rem",
                  }}
                >
                  {article.category && (
                    <small>{article.category}</small>
                  )}

                  {article.locale && (
                    <small>{article.locale}</small>
                  )}
                </div>

                <p>
                  {String(article.content || "").slice(0, 300)}
                  {String(article.content || "").length > 300 ? "…" : ""}
                </p>

                <small>
                  Read the full lesson →
                </small>
              </Card>
            ))}
          </div>
        ) : (
          <div className="result">
            <h2>Knowledge library is growing.</h2>

            <p>
              Published Supabase articles will appear here as the knowledge
              library grows.
            </p>

            <p>
              The library is designed to eventually support the broader
              learning system behind the VERIFY BEFORE YOU TRUST platform.
            </p>

            <Link href="/learn">
              Explore learning topics →
            </Link>
          </div>
        )}
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Turn knowledge into a habit.</strong>

          <p>
            Reading about a threat is only the beginning. Practice the
            decision in a simulation, check your security habits, and use the
            appropriate tool when a real situation occurs.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}