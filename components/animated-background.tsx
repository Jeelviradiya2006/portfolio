"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface BlobProps {
  color: string;
  size: string;
  initialX: number;
  initialY: number;
  duration: number;
  delay: number;
}

function FloatingBlob({ color, size, initialX, initialY, duration, delay }: BlobProps) {
  return (
    <motion.div
      className="absolute rounded-full filter blur-[120px] opacity-20 pointer-events-none select-none"
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 80%)`,
        width: size,
        height: size,
        left: `${initialX}%`,
        top: `${initialY}%`,
      }}
      animate={{
        x: [0, 40, -30, 0],
        y: [0, -50, 30, 0],
        scale: [1, 1.15, 0.9, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export function AnimatedBackground() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* Dark Ambient Base Gradient */}
      <div className="absolute inset-0 bg-background" />

      {/* Grid Pattern with modern fading mask */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"
        style={{
          maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)",
        }}
      />

      {/* Modern Developer Subtle Dot Matrix */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(rgba(168,85,247,0.015)_1.5px,transparent_1.5px)] bg-[size:30px_30px]"
        style={{
          maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 95%)",
        }}
      />

      {/* Floating Glowing Accent Blobs */}
      <FloatingBlob color="#6366f1" size="50vw" initialX={-15} initialY={10} duration={35} delay={0} />
      <FloatingBlob color="#a855f7" size="45vw" initialX={65} initialY={25} duration={30} delay={2} />
      <FloatingBlob color="#3b82f6" size="40vw" initialX={15} initialY={65} duration={40} delay={4} />

      {/* Soft Glow Radial Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.03),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.02),transparent_60%)]" />
    </div>
  );
}
