"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Position references for requestAnimationFrame
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringRef = useRef({ x: 0, y: 0 });
  const dotElementRef = useRef<HTMLDivElement>(null);
  const ringElementRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setIsMounted(true);

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleReducedMotionChange);

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    // Keep custom cursor in viewport boundaries
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Handle clicking state
    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      // Spawn a click ripple at the current position
      setRipples((prev) => [...prev, { id: Date.now(), x: e.clientX, y: e.clientY }]);
    };
    const handleMouseUp = () => setIsClicking(false);

    // High performance hover state tracking
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive =
        target.tagName === "A" ||
        target.closest("a") ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest(".group") || // project cards use 'group' class
        window.getComputedStyle(target).cursor === "pointer";

      setIsHovered(!!isInteractive);
    };

    // Smooth movement interpolation loop (lerp) via requestAnimationFrame
    const updatePositions = () => {
      const dot = dotElementRef.current;
      const ring = ringElementRef.current;

      if (dot && ring && isVisible) {
        // Dot tracks exactly
        dot.style.transform = `translate3d(${mouseRef.current.x}px, ${mouseRef.current.y}px, 0)`;

        // Ring interpolates with smooth easing
        const lerpFactor = 0.15; // smooth lag speed
        ringRef.current.x += (mouseRef.current.x - ringRef.current.x) * lerpFactor;
        ringRef.current.y += (mouseRef.current.y - ringRef.current.y) * lerpFactor;

        ring.style.transform = `translate3d(${ringRef.current.x}px, ${ringRef.current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(updatePositions);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);

    rafRef.current = requestAnimationFrame(updatePositions);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      mediaQuery.removeEventListener("change", handleReducedMotionChange);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible]);

  // Clean up ripples after animation finishes
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  if (!isMounted || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block select-none">
      {/* Precision Core Dot */}
      <div
        ref={dotElementRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary mix-blend-difference"
        style={{
          marginLeft: "-4px",
          marginTop: "-4px",
          transition: "transform 0.05s ease-out, scale 0.2s ease-out",
          transform: `translate3d(${mouseRef.current.x}px, ${mouseRef.current.y}px, 0)`,
          scale: isClicking ? 0.7 : isHovered ? 1.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* Lag-Eased Trailing Ring */}
      <div
        ref={ringElementRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-primary/50 mix-blend-difference"
        style={{
          marginLeft: "-20px",
          marginTop: "-20px",
          boxShadow: isHovered 
            ? "0 0 15px rgba(99, 102, 241, 0.4), inset 0 0 10px rgba(99, 102, 241, 0.2)" 
            : "0 0 0px transparent",
          backgroundColor: isHovered ? "rgba(99, 102, 241, 0.1)" : "rgba(99, 102, 241, 0)",
          transition: "scale 0.25s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.25s, border-color 0.25s, box-shadow 0.25s",
          transform: `translate3d(${ringRef.current.x}px, ${ringRef.current.y}px, 0)`,
          scale: isClicking ? 0.8 : isHovered ? 1.6 : 1,
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* High-Performance Click Ripples */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0.1, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed top-0 left-0 w-12 h-12 rounded-full border border-primary/80 mix-blend-difference"
            style={{
              left: ripple.x,
              top: ripple.y,
              marginLeft: "-24px",
              marginTop: "-24px",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
