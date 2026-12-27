import type { Metadata } from "next";
import SchemaInjector from "@/components/seo/SchemaInjector";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | URJA Japanese Language Programs India",
  description: "Common questions about URJA programs — levels, fees, online classes, JLPT, and Japan career guidance.",
  openGraph: {
    title: "Frequently Asked Questions | URJA Japanese Language Programs India",
    description: "Common questions about URJA programs — levels, fees, online classes, JLPT, and Japan career guidance.",
    type: "website",
    url: "/faq",
  },
  alternates: {
    canonical: "/faq",
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What levels do you teach?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "N5 through N1 — all five JLPT levels. We also offer Business Japanese, Conversation Japanese, and Business Culture programs."
      }
    },
    {
      "@type": "Question",
      "name": "Are classes available online?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — online and offline with the same structured format, material, and assessments."
      }
    },
    {
      "@type": "Question",
      "name": "What JLPT level do I need for a job in Japan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "N4 for SSW pathways. N3 for most Japan roles. N2 for corporate and IT. N1 for senior and graduate roles."
      }
    },
    {
      "@type": "Question",
      "name": "Is JLPT enough to get a job in Japan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JLPT is the primary language requirement, but most roles also need practical communication ability, relevant work experience, and a visa pathway."
      }
    }
  ]
};

export default function FAQPage() {
  const faqGroups = [
    {
      category: "Our Services",
      faqs: [
        { q: "What levels do you teach?", a: "N5 through N1 — all five JLPT levels. We also offer Business Japanese, Conversation Japanese, and Business Culture programs." },
        { q: "Do I need prior Japanese to join?", a: "No. Our N5 program is for complete beginners. If you have prior knowledge, we will assess your level and recommend a starting point." },
        { q: "Are classes online or offline?", a: "Both. Online and offline with the same structured format, material, and assessments." },
        { q: "How long does each program take?", a: "6 months for basic levels, and 1 year for N2 and above." },
        { q: "Is a demo class available before enrollment?", a: "Please contact us for demo class details." },
      ]
    },
    {
      category: "JLPT",
      faqs: [
        { q: "When is JLPT held in India?", a: "Twice a year — typically July and December. We align our batches to the exam schedule." },
        { q: "What JLPT level do I need for a job in Japan?", a: "N4 for Specified Skilled Worker pathways. N3 for most Japan-based roles. N2 for corporate and IT positions. N1 for senior or graduate-level roles." },
        { q: "Is JLPT enough to get a job in Japan?", a: "JLPT is the primary language requirement, but most roles also require practical communication ability, relevant work experience, and a visa pathway. See our Why Japan page for the full picture." },
      ]
    },
    // {
    //   category: "Fees and Enrollment",
    //   faqs: [
    //     { q: "What are the fees?", a: "[URJA TO SUPPLY]" },
    //     { q: "How do I enroll?", a: "Book a free consultation — we will recommend the right program and walk you through next steps." },
    //   ]
    // },
    {
      category: "Corporate and Institutional",
      faqs: [
        { q: "Do you offer programs for companies?", a: "Yes. We build custom programs for companies, colleges, and institutions. Contact us to discuss your requirement." },
        { q: "Do you offer programs for colleges?", a: "Yes — faculty development, student programs, and Japan career awareness sessions. Contact us to discuss." },
      ]
    }
  ];

  return (
    <div className="flex flex-col flex-1">
      <SchemaInjector schema={faqSchema} />

      {/* Hero */}
      <section className="py-24 bg-secondary/30 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">Everything you need to know about our programs and the Japan journey.</p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl space-y-16">
          {faqGroups.map((group, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold mb-6 text-primary">{group.category}</h2>
              <div className="space-y-4">
                {group.faqs.map((faq, j) => (
                  <details key={j} className="group bg-card border border-border rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-lg hover:bg-secondary/20 transition-colors">
                      {faq.q}
                      <span className="relative flex shrink-0 ml-4 w-5 h-5 items-center justify-center">
                        <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:-rotate-180 text-muted-foreground" />
                      </span>
                    </summary>
                    <div className="p-6 pt-0 text-muted-foreground leading-relaxed border-t border-border/50 mt-2 bg-secondary/10">
                      <p className="mt-4">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-foreground text-background text-center border-t border-border/10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Still have questions?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary/20 text-background border border-background/20 px-8 py-4 rounded-full text-lg font-medium hover:bg-secondary/30 transition-all w-full sm:w-auto"
            >
              WhatsApp us
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all w-full sm:w-auto"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
