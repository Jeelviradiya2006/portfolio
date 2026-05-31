"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} Jeel Viradiya. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Built with Next.js, TailwindCSS & Framer Motion
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Jeelviradiya2006"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com/u/Jeel9428/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
              aria-label="LeetCode Profile"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-7.733 7.73a1.37 1.37 0 1 0 1.937 1.937l7.735-7.73a1.366 1.366 0 0 0-.978-2.351zM6.924 9.616a1.374 1.374 0 0 0-.026 1.937l5.052 5.05a1.37 1.37 0 1 0 1.937-1.937l-5.05-5.05a1.37 1.37 0 0 0-1.913.013zm6.6 6.588a1.374 1.374 0 0 0-.026 1.937l1.378 1.377a1.37 1.37 0 1 0 1.937-1.937l-1.378-1.378a1.37 1.37 0 0 0-1.913.013zM21.586 10.42a1.374 1.374 0 0 0-.961.414l-7.733 7.73a1.37 1.37 0 1 0 1.937 1.937l7.735-7.73a1.366 1.366 0 0 0-.978-2.351z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
