"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function ClosingCTA() {

  return (
    <section className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Have a question? We are happy to talk.</h2>
          <p className="text-xl text-muted/80 mb-12 max-w-2xl mx-auto">
            Whether you are a student, professional, or an organization, let's find the right Japanese language program for your goals.
          </p>
          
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
        </motion.div>
      </div>
    </section>
  );
}
