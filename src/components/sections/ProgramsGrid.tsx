"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "JLPT Coaching (N5–N1)",
    description: "N5 to N1 — grammar, vocabulary, kanji, mock tests.",
    link: "/programs/jlpt-coaching"
  },
  {
    title: "Conversation Japanese",
    description: "Practical spoken Japanese for real situations.",
    link: "/programs/kaiwa"
  },
  {
    title: "Business Japanese",
    description: "Workplace communication for Japan-connected professionals.",
    link: "/programs/business-japanese"
  },
  {
    title: "Business Culture",
    description: "Workplace norms and professional expectations in Japan.",
    link: "/programs/business-culture"
  },
  {
    title: "Corporate & Institutional Training",
    description: "Custom programs for companies and colleges.",
    link: "/programs/corporate-training"
  },
  {
    title: "Train the Trainers",
    description: "For aspiring and existing Japanese language teachers.",
    link: "/programs/train-the-trainers"
  },
  {
    title: "Translation & Interpretation",
    description: "Linguistic services for corporate meetings, documents, and audits.",
    link: "/programs/translation-interpretation"
  },
  {
    title: "Hiring a Bilingual Professional",
    description: "Sourcing and evaluating qualified Japanese bilingual talent.",
    link: "/programs/bilingual-hiring"
  }
];

export default function ProgramsGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find the program that fits your goal. Online and offline batches available.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((program, index) => (
            <motion.div 
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <Link href={program.link} className="block group h-full">
                <Card className="h-full bg-card/90 backdrop-blur-sm rounded-3xl border-border/50 transition-all duration-300 hover:-translate-y-2 group-hover:shadow-xl group-hover:border-primary/20 overflow-hidden">
                  <div className="h-2 w-full bg-secondary group-hover:bg-primary transition-colors" />
                  <CardHeader>
                    <CardTitle className="text-xl">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col justify-between h-[calc(100%-5rem)]">
                    <p className="text-muted-foreground mb-6">{program.description}</p>
                    <div className="flex items-center text-sm font-medium text-primary mt-auto">
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
