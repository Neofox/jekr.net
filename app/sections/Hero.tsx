"use client";

import { motion } from "framer-motion";
import AnimatedVinyl from "@/components/AnimatedVinyl";
import NeonButton from "@/components/NeonButton";
import { artist } from "@/lib/metadata";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <AnimatedVinyl />

      {/* subtle vignette + noise overlay */}
      <div className="absolute inset-0 -z-10 bg-noise opacity-30" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_90%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 max-w-4xl"
      >
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime">
          French DJ / Producer Based in Seoul
        </p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="text-7xl font-black uppercase tracking-tighter text-white sm:text-8xl md:text-9xl text-glow-cyan"
        >
          {artist.name}
        </motion.h1>

        <p className="mt-6 text-xl font-medium text-muted sm:text-2xl">
          {artist.tagline}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {artist.genres.map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-border bg-background/60 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-foreground backdrop-blur-sm"
            >
              {genre}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <NeonButton href={artist.links.instagram} external variant="cyan" size="lg">
            Follow on Instagram
          </NeonButton>
          <NeonButton href="#latest" variant="lime" size="lg">
            Latest Drop
          </NeonButton>
        </div>
      </motion.div>

      <motion.a
        href="#latest"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 text-muted transition-colors hover:text-cyan"
        aria-label="Scroll to latest drop"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </motion.a>
    </section>
  );
}
