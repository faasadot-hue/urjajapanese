import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About URJA & Student Results | Japanese Language Training India",
  description: "Learn about URJA Enexus, founded by Prachi Jadhav. Read our student success stories, JLPT outcomes, and founder credentials.",
  openGraph: {
    title: "About URJA & Student Results | Japanese Language Training India",
    description: "Learn about URJA Enexus, founded by Prachi Jadhav. Read our student success stories, JLPT outcomes, and founder credentials.",
    type: "website",
    url: "/about",
  },
  alternates: {
    canonical: "/about",
  }
};

export default function AboutPage() {
  const stories = Array(6).fill({
    quote: "[Quote]",
    name: "[Name]",
    program: "[Program]",
    outcome: "[Outcome — specific: cleared N2, placed at XYZ, Japan internship]"
  });

  const jlptPerformance = [
    { level: "N5", appeared: "2,350", passed: "1,987", rate: 84.5, highlight: false },
    { level: "N4", appeared: "890", passed: "650", rate: 73, highlight: false },
    { level: "N3", appeared: "577", passed: "498", rate: 86.3, highlight: true },
    { level: "N2", appeared: "30", passed: "15", rate: 50, highlight: false },
  ];

  const founderCredentials = [
    {
      title: "JLPT N1 Certified",
      description: "Highest Japanese proficiency level",
    },
    {
      title: "MBA (Finance)",
      description: "Savitribai Phule Pune University — brings business rigour to every engagement",
    },
    {
      title: "Advanced Diploma in Japanese",
      description: "Specialist academic foundation beyond standard language training",
    },
    {
      title: "Production Planner, 3M Japan",
      description: "Firsthand corporate experience inside a Japanese company",
    },
    {
      title: "11 years of Experience",
      description: "Teaching Japanese since 2015",
    },
  ];

  return (
    <div className="flex flex-col flex-1">
      {/* Hero / Header */}
      <section className="py-24 bg-secondary/30 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-8">
            About <span className="text-primary">URJA</span>
          </h1>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-16 bg-background border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-y-10 md:gap-0 text-center md:divide-x divide-border max-w-6xl mx-auto">
            <div className="px-6 md:px-8">
              <p className="text-4xl md:text-6xl font-bold text-primary mb-2">5,000+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Students trained</p>
            </div>
            <div className="px-6 md:px-8">
              <p className="text-4xl md:text-6xl font-bold text-primary mb-2">850+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Active Students</p>
            </div>
            <div className="px-6 md:px-8">
              <p className="text-4xl md:text-6xl font-bold text-primary mb-2">11+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Years</p>
            </div>
            <div className="px-6 md:px-8">
              <p className="text-4xl md:text-6xl font-bold text-primary mb-2">20+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Qualified Trainers</p>
            </div>
          </div>
        </div>
      </section>

      {/* JLPT Performance */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-10">
            <p className="text-s font-bold uppercase tracking-[0.2em] text-primary mb-3">
              Performance
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
              How many students passed the JLPT
            </h2>
            <p className="text-lg text-muted-foreground">
              Historical performance since 2015
            </p>
          </div>

          <div className="space-y-4">
            {jlptPerformance.map((item) => (
              <div
                key={item.level}
                className={`rounded-2xl border p-5 md:p-6 shadow-sm transition-shadow hover:shadow-md ${item.highlight
                  ? "bg-primary/5 border-primary/25"
                  : "bg-card border-border"
                  }`}
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4 md:gap-5">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-foreground text-background flex items-center justify-center text-xl md:text-2xl font-bold shrink-0">
                      {item.level}
                    </div>
                    <div className="space-y-1">
                      <p className="text-base md:text-lg font-medium text-foreground">
                        {item.appeared} appeared
                      </p>
                      <p className="text-base md:text-lg text-muted-foreground">
                        {item.passed} passed
                      </p>
                    </div>
                  </div>

                  <p className="text-2xl md:text-3xl font-bold text-primary shrink-0">
                    {item.rate}%
                  </p>
                </div>

                <div className="h-2.5 w-full rounded-full bg-primary/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm md:text-base font-semibold text-primary flex items-center gap-2">
            <span aria-hidden="true">★</span>
            <span>N3: 86.3% pass rate — highest across all levels</span>
          </p>
        </div>
      </section>

      {/* Student Stories */}
      {/* <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Student Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((story, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-border flex flex-col relative overflow-hidden group">
                <Quote className="absolute top-4 right-4 w-12 h-12 text-secondary/50 -rotate-6 transition-transform group-hover:rotate-0" />
                <p className="text-lg italic text-foreground mb-8 relative z-10">&quot;{story.quote}&quot;</p>
                <div className="mt-auto relative z-10 pt-6 border-t border-border">
                  <p className="font-bold">{story.name}</p>
                  <p className="text-sm text-muted-foreground mb-3">{story.program}</p>
                  <div className="inline-block bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-semibold">
                    {story.outcome}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Founder (Below student stories) */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-10">
            <p className="text-s font-bold uppercase tracking-[0.2em] text-primary mb-3">
              Meet the Founder
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Prachi Ratnakar Jadhav
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 items-start mb-10">
            <div className="w-44 h-44 sm:w-48 sm:h-48 shrink-0 rounded-2xl bg-secondary border border-border overflow-hidden relative">
              <Image
                src="/pic.jpeg"
                alt="Prachi Ratnakar Jadhav"
                fill
                className="object-cover object-top"
              />
            </div>

            <div className="pt-1">
              <p className="text-xl md:text-2xl font-bold text-primary mb-3">
                Founder, URJA
              </p>
              <p className="text-lg italic text-muted-foreground leading-relaxed">
                Founded to make India–Japan connections, opportunities and networks more accessible.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {founderCredentials.map((item) => (
              <div
                key={item.title}
                className="bg-card rounded-2xl border border-border p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg md:text-xl font-bold text-primary mb-1">
                  {item.title}
                </h3>
                <p className="text-base text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-foreground text-background text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-10 py-5 rounded-full text-lg font-bold hover:bg-primary/90 transition-all inline-flex items-center group"
          >
            Request a Call
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
