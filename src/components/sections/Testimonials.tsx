"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

// Placeholder data - [URJA TO SUPPLY]
const testimonials = [
  {
    quote: "The structured approach really helped me clear N2 on my first attempt. The mock tests were exactly like the real exam.",
    name: "Aditi S.",
    program: "JLPT Coaching (N2)",
    outcome: "Cleared N2, placed at Tokyo IT firm"
  },
  {
    quote: "I learned how to write professional emails and understand meeting nuances. Completely changed how I interact with my Japanese clients.",
    name: "Rahul M.",
    program: "Business Japanese",
    outcome: "Leading offshore team for Japanese client"
  },
  {
    quote: "The speaking practice gave me the confidence to finally use the Japanese I've been studying for years. Highly recommended.",
    name: "Priya K.",
    program: "Conversation Japanese",
    outcome: "Selected for Japan internship program"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Student Outcomes</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from our structured training methodology.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <Card className="h-full relative overflow-hidden bg-card/90 backdrop-blur-sm rounded-3xl border-border/50 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/20">
                <Quote className="absolute top-6 right-6 w-12 h-12 text-secondary opacity-50" />
                <CardContent className="pt-8 h-full flex flex-col">
                  <p className="text-lg mb-8 relative z-10 font-medium leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-auto">
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.program}</p>
                    <div className="mt-4 pt-4 border-t border-secondary/50">
                      <p className="text-sm font-semibold text-primary">{testimonial.outcome}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
