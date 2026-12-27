"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FounderBrief() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-secondary/20 rounded-3xl p-8 md:p-12 border border-secondary/50">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-secondary overflow-hidden shrink-0 flex items-center justify-center border-4 border-background shadow-xl"
            >
              {/* URJA TO SUPPLY: High-res photo of Prachi */}
              {/* Note: src="/founder-placeholder.jpg" should be replaced with actual image */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground p-4 bg-secondary z-0">
                <p className="text-sm font-medium">Founder Photo</p>
                <p className="text-xs opacity-70">[URJA TO SUPPLY]</p>
              </div>
              {/* <Image 
                src="/founder.jpg" 
                alt="Prachi - Founder of URJA" 
                fill 
                className="object-cover z-10"
                sizes="(max-width: 768px) 192px, 256px"
              /> */}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 text-center md:text-left"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Prachi Jadhav</h2>
              <p className="text-lg text-primary font-medium mb-6">Founder, URJA Enexus Private Limited</p>

              <div className="space-y-4 text-lg text-muted-foreground mb-8">
                <p>11+ years · 7,000+ students trained · Japanese language and Japan career programs</p>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center text-foreground font-medium hover:text-primary transition-colors"
              >
                About URJA and our team
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
