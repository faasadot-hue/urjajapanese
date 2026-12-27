import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data/blogs";
import { siteConfig } from "@/lib/site-config";

export async function generateStaticParams() {
  return blogPosts
    .filter((post) => !post.customPage)
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | URJA",
    };
  }

  return {
    title: `${post.title} | URJA Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${post.slug}`,
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1 bg-background">
      {/* Header */}
      <section className="py-16 md:py-24 bg-secondary/10 border-b border-border">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to all blogs
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              {post.keyword}
            </span>
            <span className="inline-flex items-center text-xs font-medium text-muted-foreground">
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Body */}
      <article className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-lg leading-relaxed text-foreground/90">
          {post.sections.map((section, idx) => {
            if (section.type === "paragraphs") {
              return (
                <div key={idx} className="space-y-5">
                  {section.heading && (
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground pt-4">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              );
            }

            if (section.type === "numbered") {
              return (
                <div key={idx} className="space-y-6 py-2">
                  {section.heading && (
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                      {section.heading}
                    </h2>
                  )}
                  <ol className="space-y-5">
                    {section.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="bg-card border border-border rounded-2xl p-6 shadow-sm"
                      >
                        <div className="flex items-start gap-4">
                          <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {iIdx + 1}
                          </span>
                          <div>
                            <h3 className="text-xl font-bold text-foreground mb-2">
                              {item.title}
                            </h3>
                            <p className="text-base text-muted-foreground leading-relaxed">
                              {item.body}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            }

            return (
              <div key={idx} className="space-y-5 pt-4">
                {section.heading && (
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    {section.heading}
                  </h2>
                )}
                <ul className="space-y-4">
                  {section.items.map((item, bIdx) => (
                    <li
                      key={bIdx}
                      className="bg-secondary/20 border border-border rounded-2xl p-5"
                    >
                      <p className="text-base text-muted-foreground leading-relaxed">
                        <span className="font-bold text-foreground">
                          {item.title}:{" "}
                        </span>
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {post.notes && post.notes.length > 0 && (
            <div className="border-t border-border pt-6 space-y-2 text-base italic text-muted-foreground">
              {post.notes.map((note, nIdx) => (
                <p key={nIdx}>{note}</p>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* CTA */}
      <section className="py-20 bg-foreground text-background text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">
            Want guided Japanese learning?
          </h2>
          <p className="text-muted/80 mb-8 text-lg">
            Talk to our team to find the right course or batch for your goals.
          </p>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all inline-flex items-center group"
          >
            Request a Call
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
