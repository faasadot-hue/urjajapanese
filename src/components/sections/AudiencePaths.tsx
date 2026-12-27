"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const paths = [
  {
    title: "For Students",
    description: "JLPT Preparation and Japan Career Guidance",
    link: "/programs/jlpt-coaching"
  },
  {
    title: "For Professionals",
    description: "Business Japanese and Workplace Communication",
    link: "/programs/business-japanese"
  },
  {
    title: "For Colleges",
    description: "Club Activities, Faculty Programs and Student Japan Initiatives",
    link: "/programs/institutional-partnerships"
  },
  {
    title: "For Companies",
    description: "Corporate Japanese Training and Workshops",
    link: "/programs/corporate-training"
  }
];

export default function AudiencePaths() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {paths.map((path, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <Link href={path.link} className="block group h-full">
                <Card className="h-full bg-card/90 backdrop-blur-sm rounded-3xl border-border/50 transition-all duration-300 hover:-translate-y-2 group-hover:shadow-xl group-hover:border-primary/20 overflow-hidden">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl text-primary group-hover:text-primary/80 transition-colors">
                      {path.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 min-h-[48px]">{path.description}</p>
                    <div className="flex items-center text-sm font-medium text-foreground">
                      Explore path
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
