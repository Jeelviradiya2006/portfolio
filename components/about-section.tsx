"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-2 mb-6">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">About Me</span>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Full Stack Developer building scalable, high-performance web 
            applications with modern frontend and backend technologies.
          </p>
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-2xl mx-auto">
            I specialize in creating seamless experiences across both frontend
            and backend technologies, always focusing on clean code,
            performance, and innovation. My approach combines technical
            excellence with a deep understanding of user needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

