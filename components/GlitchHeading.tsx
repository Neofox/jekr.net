"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface GlitchHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlitchHeading({ children, className = "" }: GlitchHeadingProps) {
  const [glitchKey, setGlitchKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchKey((k) => k + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.h1
      key={glitchKey}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative inline-block ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute inset-0 z-0 text-cyan opacity-0 animate-glitch"
        style={{ clipPath: "inset(10% 0 60% 0)", transform: "translate(-4px, 0)" }}
      >
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 z-0 text-purple opacity-0 animate-glitch"
        style={{
          clipPath: "inset(60% 0 10% 0)",
          transform: "translate(4px, 0)",
          animationDelay: "0.1s",
        }}
      >
        {children}
      </span>
    </motion.h1>
  );
}
