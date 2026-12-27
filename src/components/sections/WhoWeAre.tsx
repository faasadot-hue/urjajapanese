"use client";

import { motion } from "framer-motion";

export default function WhoWeAre() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            WHO WE ARE
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            URJA is a Japan-focused talent development and workforce solutions
            company helping organizations build, hire, and develop
            Japanese-speaking professionals. Through training, recruitment, and
            language services, we bridge the talent gap between India and
            Japan.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
