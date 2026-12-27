import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data/blogs";

export const metadata: Metadata = {
  title: "Blog & Insights | URJA Japanese Language Programs India",
  description:
    "Guides, insights, and career pathways for Indian professionals and students targeting Japan.",
  openGraph: {
    title: "Blog & Insights | URJA Japanese Language Programs India",
    description:
      "Guides, insights, and career pathways for Indian professionals and students targeting Japan.",
    type: "website",
    url: "/blog",
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <div className="flex flex-col flex-1 py-14 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Blog &amp; Insights
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Practical guides and roadmaps for Japanese language learners and
            professionals moving to Japan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-6 max-w-3xl mx-auto">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md flex flex-col h-full min-w-0"
            >
              <div className="h-36 shrink-0 bg-primary/5 flex items-center justify-center relative overflow-hidden border-b border-border/50">
                <BookOpen className="w-10 h-10 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-3 right-3 inline-flex items-center bg-background/90 backdrop-blur-sm text-xs font-medium text-muted-foreground px-2.5 py-0.5 rounded-full border border-border/50">
                  <Clock className="w-3 h-3 mr-1 text-primary" />
                  {post.readTime}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col min-w-0">
                <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider truncate shrink-0">
                  {post.keyword}
                </p>
                <h2 className="text-lg font-bold leading-snug mb-2.5 line-clamp-2 min-h-[2.75em] group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-3.5 border-t border-border">
                  <span className="inline-flex items-center text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    Read article
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
