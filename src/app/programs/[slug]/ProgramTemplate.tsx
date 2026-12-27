"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { ProgramData } from "@/lib/data/programs";
import { siteConfig } from "@/lib/site-config";

export default function ProgramTemplate({ program }: { program: ProgramData }) {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="bg-secondary/10 py-24 md:py-32">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-foreground"
          >
            {program.hero.h1}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
          >
            {program.hero.subline}
          </motion.p>
          {program.hero.quickInfo && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center bg-background px-6 py-3 rounded-full border shadow-sm text-sm font-medium mb-12"
            >
              <span className="text-primary mr-2">Quick info:</span> {program.hero.quickInfo}
            </motion.div>
          )}
        </div>
      </section>

      {/* What is Covered Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{program.whatIsCovered.sectionTitle}</h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {program.whatIsCovered.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-bold mb-3 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  {item.heading}
                </h3>
                <p className="text-muted-foreground pl-9">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <div className="inline-flex items-center gap-2 text-lg font-semibold text-primary">
              <span>And More...</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Extra Section (if exists) */}
      {program.extraSection && (
        <section className="py-24 bg-secondary/20 border-y">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-4">{program.extraSection.sectionTitle}</h2>
            </div>
            <ul className="space-y-4">
              {program.extraSection.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-lg">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Who is it for Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{program.whoIsItFor.sectionTitle}</h2>
            <div className="w-20 h-1 bg-foreground rounded-full" />
          </div>

          <div className="bg-card border rounded-3xl p-8 md:p-12 shadow-sm">
            <ul className="space-y-6">
              {program.whoIsItFor.items.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                    <ArrowRight className="w-4 h-4 text-foreground" />
                  </div>
                  {typeof item === 'string' ? (
                    <p className="text-xl pt-1.5">{item}</p>
                  ) : (
                    <div>
                      <h4 className="text-xl font-bold">{item.heading}</h4>
                      <p className="text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Program CTA */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-10">Start preparing for your goal.</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all w-full sm:w-auto shadow-md hover:-translate-y-1"
            >
              Request a Call
            </a>
            <a 
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background/10 text-background border-2 border-background/20 hover:bg-background/20 hover:border-background/40 px-8 py-4 rounded-full text-lg font-medium transition-all w-full sm:w-auto hover:-translate-y-1"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
