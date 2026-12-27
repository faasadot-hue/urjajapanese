"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const stats = [
  { value: "5000+", label: "Students Trained" },
  { value: "850+", label: "Students Currently Enrolled" },
  { value: "11+", label: "Years in Market" },
];

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }
    }
  };

  return (
    <section className="relative py-28 md:py-40 overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-8 text-foreground"
          >
            Building Japan-Ready Talent for{" "}
            <span className="whitespace-nowrap">
              India <span className="text-primary">&amp;</span> Japan<span className="text-primary">.</span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-2xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Japanese Language Training Recruitment
            <br /> Translation & Interpretation
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 bg-background/80 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-border/50"
          >
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className={`text-4xl md:text-5xl font-extrabold mb-2 ${index === 0 ? 'text-primary' : 'text-foreground'}`}>
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-10 py-5 rounded-full text-xl font-bold hover:bg-primary/90 transition-all w-full sm:w-auto shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center"
            >
              Request a Call
            </a>
            <Link
              href="/programs"
              className="bg-background/90 backdrop-blur-sm text-foreground border-2 border-foreground/20 hover:border-foreground/50 px-10 py-5 rounded-full text-xl font-bold transition-all w-full sm:w-auto hover:shadow-lg hover:-translate-y-1 flex items-center justify-center"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />
    </section >
  );
}
