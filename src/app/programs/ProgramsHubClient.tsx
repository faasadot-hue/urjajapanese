"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { programs } from "@/lib/data/programs";
import { siteConfig } from "@/lib/site-config";

export default function ProgramsHubClient() {
  const allPrograms = Object.values(programs);

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-secondary/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-foreground"
          >
            Find the program that fits your goal
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12"
          >
            All programs are available online and offline. Not sure which is right for you? Request a call.
          </motion.p>
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a 
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all inline-block shadow-md hover:-translate-y-1"
            >
              Request a Call
            </a>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-24 bg-transparent">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {allPrograms.map((program, index) => (
              <motion.div 
                key={program.slug}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <Link href={`/programs/${program.slug}`} className="block group h-full">
                  <div className="h-full bg-card/90 backdrop-blur-sm rounded-3xl p-8 border border-border/50 transition-all duration-300 hover:-translate-y-2 group-hover:shadow-xl group-hover:border-primary/20 flex flex-col relative overflow-hidden">
                    <div className="h-2 w-full bg-secondary group-hover:bg-primary transition-colors absolute top-0 left-0 right-0" />
                    
                    <div className="mb-6 pt-2">
                      <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-semibold rounded-full mb-4">
                        For {program.hubData.for}
                      </span>
                      <h2 className="text-2xl font-bold mb-3">{program.hubData.title}</h2>
                      <p className="text-muted-foreground">{program.hubData.description}</p>
                    </div>

                    <div className="flex items-center text-sm font-medium text-primary mt-auto pt-6 border-t border-border">
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-20 text-center">
            <p className="text-lg text-muted-foreground mb-6">Not sure which program? Request a call.</p>
            <a 
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 rounded-full text-lg font-medium transition-all inline-block"
            >
              Talk to our team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
