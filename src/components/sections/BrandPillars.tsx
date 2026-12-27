"use client";

import { motion } from "framer-motion";

const pillars = [
  "We teach Japanese for use — not just for exams.",
  "Every program is structured: material, practice, and assessment at every stage.",
  "We keep Japan career outcomes in focus throughout — not just the next level."
];

export default function BrandPillars() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="space-y-8 text-center"
        >
          {pillars.map((pillar, index) => (
            <motion.p 
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              className={`text-2xl md:text-3xl leading-relaxed ${index === 0 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}
            >
              {pillar}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
