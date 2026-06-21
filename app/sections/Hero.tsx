"use client";

import { motion } from "framer-motion";
import GlitchHeading from "@/components/GlitchHeading";
import NeonButton from "@/components/NeonButton";
import { artist } from "@/lib/metadata";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 -z-20 bg-[length:200%_200%] animate-gradient"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #050505 0%, #1a0524 35%, #050505 65%, #00151a 100%)",
        }}
      />

      {/* Noise overlay */}
      <div className="absolute inset-0 -z-10 bg-noise opacity-40" />

      {/* Glow orbs */}
      <div className="absolute -left-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-purple/20 blur-[100px]" />
      <div className="absolute -right-32 bottom-1/4 -z-10 h-80 w-80 rounded-full bg-cyan/15 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl"
      >
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime">
          French DJ / Producer — Based in Seoul
        </p>

        <GlitchHeading className="text-7xl font-black uppercase tracking-tighter text-white sm:text-8xl md:text-9xl text-glow-cyan">
          {artist.name}
        </GlitchHeading>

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
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 text-muted transition-colors hover:text-cyan"
        aria-label="Scroll to latest drop"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </motion.a>
    </section>
  );
}
