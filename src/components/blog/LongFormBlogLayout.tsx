import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, Clock, User } from "lucide-react";
import { blogPosts } from "@/lib/data/blogs";
import { siteConfig } from "@/lib/site-config";
import SchemaInjector from "@/components/seo/SchemaInjector";

export type TocItem = {
  id: string;
  label: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

type LongFormBlogLayoutProps = {
  slug: string;
  keyword: string;
  readTime: string;
  title: string;
  breadcrumbTitle: string;
  subtitle: string;
  publishedDate: string;
  publishedIso: string;
  featuredImage: string;
  featuredImageAlt: string;
  tocItems: TocItem[];
  faqs: FaqItem[];
  faqHeading?: string;
  children: ReactNode;
};

export default function LongFormBlogLayout({
  slug,
  keyword,
  readTime,
  title,
  breadcrumbTitle,
  subtitle,
  publishedDate,
  publishedIso,
  featuredImage,
  featuredImageAlt,
  tocItems,
  faqs,
  faqHeading = "Frequently Asked Questions",
  children,
}: LongFormBlogLayoutProps) {
  const pageUrl = `https://urjalearning.com/blog/${slug}`;
  const relatedPosts = blogPosts.filter((post) => post.slug !== slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://urjalearning.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://urjalearning.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        mainEntityOfPage: pageUrl,
        headline: title,
        description: subtitle,
        image: `https://urjalearning.com${featuredImage}`,
        datePublished: publishedIso,
        dateModified: publishedIso,
        author: {
          "@type": "Person",
          name: "Prachi Ratnakar Jadhav",
        },
        publisher: {
          "@type": "Organization",
          name: "URJA Japanese Learning & Consulting",
          logo: {
            "@type": "ImageObject",
            url: "https://urjalearning.com/logo.png",
          },
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q.replace(/^\d+\.\s*/, ""),
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col flex-1 bg-background">
      <SchemaInjector schema={articleSchema} />

      {/* Article Hero */}
      <section className="py-12 md:py-16 bg-secondary/20 border-b border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-2 text-xs text-muted-foreground mb-6"
          >
            <Link href="/" className="hover:text-primary font-medium transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary font-medium transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{breadcrumbTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
                  {keyword}
                </span>
                <span className="inline-flex items-center text-xs font-medium text-muted-foreground">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-primary" />
                  {readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
                {title}
              </h1>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-muted-foreground border-t border-border">
                <span className="inline-flex items-center gap-1.5 pt-3">
                  <User className="w-3.5 h-3.5 text-primary" />
                  By <strong className="text-foreground font-semibold">Prachi Ratnakar Jadhav</strong>, URJA Japanese Learning
                </span>
                <span className="inline-flex items-center gap-1.5 pt-3">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  Published {publishedDate}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden border border-border bg-card">
                <Image
                  src={featuredImage}
                  alt={featuredImageAlt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Shell: Sticky ToC + Content */}
      <div className="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,760px)] justify-center gap-10 lg:gap-12">
          {/* Table of Contents */}
          <aside
            aria-label="Table of contents"
            className="lg:sticky lg:top-28 lg:self-start bg-secondary/20 border border-border rounded-2xl p-5"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-foreground mb-3">
              In this guide
            </h2>
            <nav className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-2 border-b border-border/60 last:border-b-0 text-xs leading-snug text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Article Body */}
          <article className="min-w-0 space-y-10 text-base leading-relaxed text-foreground">
            {children}

            {/* Existing Site CTA */}
            <div className="bg-foreground text-background rounded-2xl p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Want guided Japanese learning?
              </h2>
              <p className="text-muted/80 mb-6 text-base md:text-lg">
                Talk to our team to find the right course or batch for your goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground px-7 py-3.5 rounded-full text-base font-medium hover:bg-primary/90 transition-colors inline-flex items-center justify-center group"
                >
                  Request a Call
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/programs/jlpt-coaching"
                  className="bg-background/10 text-background border border-background/20 hover:bg-background/20 px-7 py-3.5 rounded-full text-base font-medium transition-colors inline-flex items-center justify-center"
                >
                  Explore JLPT Coaching
                </Link>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <section id="faqs" className="scroll-mt-28 space-y-5 pt-2">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                {faqHeading}
              </h2>
              <div className="divide-y divide-border border-y border-border">
                {faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer font-semibold text-base md:text-lg text-foreground hover:text-primary transition-colors">
                      <span>{faq.q}</span>
                      <ChevronDown className="w-5 h-5 shrink-0 text-primary transition-transform duration-200 group-open:-rotate-180" />
                    </summary>
                    <div className="pb-5 pr-8 text-sm md:text-base text-muted-foreground leading-relaxed">
                      <p>{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Related Blog Articles */}
            <section className="space-y-5 pt-4 border-t border-border">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Related Blog Articles
                </h2>
                <Link
                  href="/blog"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                >
                  All blogs
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors flex flex-col"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                      {related.keyword}
                    </span>
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                      {related.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-4">
                      {related.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                      Read article
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <div className="pt-4">
              <Link
                href="/blog"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to all blogs
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
