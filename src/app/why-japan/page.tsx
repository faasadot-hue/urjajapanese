import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Why Learn Japanese? Japan Career Opportunities for Indians 2025 | URJA",
  description: "Japan's demand for international talent is growing. Visa pathways, salary data, sector opportunities for Indian students and professionals.",
  openGraph: {
    title: "Why Learn Japanese? Japan Career Opportunities for Indians 2025 | URJA",
    description: "Japan's demand for international talent is growing. Visa pathways, salary data, sector opportunities for Indian students and professionals.",
    type: "website",
    url: "/why-japan",
  },
  alternates: {
    canonical: "/why-japan",
  }
};

export default function WhyJapanPage() {
  const sectors = [
    { name: "Information Technology", desc: "Software, development, IT support — digital transformation demand" },
    { name: "Nursing & Caregiving (Kaigo)", desc: "Government-supported pathway · N4 typically required to start" },
    { name: "Manufacturing", desc: "Automotive, electronics — strong India–Japan production ties" },
    { name: "Engineering", desc: "Civil, mechanical, electrical — project and permanent roles" },
    { name: "Hospitality & Tourism", desc: "Multilingual staff demand post-pandemic recovery" },
    { name: "Education", desc: "Language teachers, exchange coordinators" },
    { name: "Business Services", desc: "Translation, interpretation, cross-border coordination" }
  ];

  const visas = [
    { name: "Engineer / Specialist in Humanities", req: "Graduates · IT and professional roles · N2–N1 preferred" },
    { name: "Specified Skilled Worker (SSW) Type 1", req: "14 sectors · Up to 5 years · N4 typically required" },
    { name: "Specified Skilled Worker (SSW) Type 2", req: "Select sectors · Indefinite stay · Family permitted · N3–N2" },

    { name: "Technical Intern Training (TITP)", req: "Manufacturing, trades · Being reformed into SSW pathway" },
    { name: "Student Visa", req: "Varies by university, program, and admission track" }

  ];

  const requirements = [
    "Practical spoken ability — real conversation, not just written test performance",
    "Workplace cultural understanding — hierarchy, etiquette, communication norms",
    "Relevant qualifications and experience in the candidate's field",
    "Demonstrated consistency in learning"
  ];

  return (
    <div className="flex flex-col flex-1">
      {/* Hero */}
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">The Japan opportunity — what the data says</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Japan has a structural labour shortage and defined pathways for international workers. Here is what the opportunity looks like for Indian candidates.
          </p>
        </div>
      </section>

      {/* Key Numbers */}
      {/* <section className="py-16 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-background/20">
            <div className="px-4">
              <p className="text-4xl md:text-5xl font-bold mb-2">820K+</p>
              <p className="text-sm opacity-80">Japan's foreign worker target</p>
            </div>
            <div className="px-4">
              <p className="text-4xl md:text-5xl font-bold mb-2">14</p>
              <p className="text-sm opacity-80">Sectors open via SSW visa</p>
            </div>
            <div className="px-4">
              <p className="text-4xl md:text-5xl font-bold mb-2">N3–N2</p>
              <p className="text-sm opacity-80">Typical JLPT requirement</p>
            </div>
            <div className="px-4">
              <p className="text-4xl md:text-5xl font-bold mb-2">₹6–15L</p>
              <p className="text-sm opacity-80">India salary for Japanese speakers</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Sectors in Demand */}
      <section className="py-22 bg-transparent">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-10">Sectors in Demand</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-foreground">
                  <th className="py-4 px-6 font-bold w-1/3">Sector</th>
                  <th className="py-4 px-6 font-bold w-2/3">What it means for Indian candidates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sectors.map((sector, i) => (
                  <tr key={i} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-4 px-6 font-semibold">{sector.name}</td>
                    <td className="py-4 px-6 text-muted-foreground">{sector.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Visa Pathways */}
      <section className="py-24 bg-secondary/5">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold mb-10">Visa Pathways</h2>
          <div className="overflow-x-auto bg-card rounded-xl border border-border shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="py-4 px-6 font-bold w-1/3">Pathway</th>
                  <th className="py-4 px-6 font-bold w-2/3">Key requirements</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visas.map((visa, i) => (
                  <tr key={i}>
                    <td className="py-4 px-6 font-semibold text-primary">{visa.name}</td>
                    <td className="py-4 px-6 text-muted-foreground">{visa.req}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What employers look for */}
      <section className="py-24 bg-transparent">
        <div className="container mx-auto px-4 max-w-4xl bg-secondary/30 rounded-3xl p-8 md:p-12 border border-border">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">A JLPT pass is the starting point — not the full picture</h2>
          <p className="text-lg text-muted-foreground mb-8">Most Japan-bound roles require more than a certificate. Employers and institutions look for:</p>
          <ul className="space-y-4">
            {requirements.map((req, i) => (
              <li key={i} className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mr-4 mt-0.5" />
                <span className="text-lg font-medium">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 bg-foreground text-background text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-2xl md:text-3xl font-medium mb-10 leading-relaxed">
            For students and professionals considering Japan, the window is real and the pathways are clear.
          </p>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-10 py-5 rounded-full text-lg font-bold hover:bg-primary/90 transition-all inline-flex items-center group"
          >
            Start preparing
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
