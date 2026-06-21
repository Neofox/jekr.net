import NeonButton from "@/components/NeonButton";
import { artist } from "@/lib/metadata";

export default function LatestDrop() {
  return (
    <section id="latest" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="group relative overflow-hidden rounded-lg border border-border bg-background/80 p-8 sm:p-12">
          {/* neon border glow */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan/20 via-purple/20 to-lime/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime">
            Latest Drop
          </p>
          <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
            New Mix Coming Soon
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Bedroom sessions are turning into proper mixes. The first JΞKR set
            will land here first, so follow along to catch it.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <NeonButton href={artist.links.instagram} external variant="cyan">
              Get Updates on Instagram
            </NeonButton>
          </div>
        </div>
      </div>
    </section>
  );
}
