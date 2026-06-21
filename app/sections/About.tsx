import { artist } from "@/lib/metadata";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple">
            About
          </p>
          <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            From Bedroom to Bass
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Hi, I&apos;m <strong className="text-foreground">{artist.name}</strong> — a
              French DJ and producer now based in <strong className="text-foreground">Seoul</strong>.
              I&apos;m just getting started, spending most nights digging through
              dubstep, drum & bass, and future bass records in my bedroom.
            </p>
            <p>
              This site is the home for everything I&apos;m working on: mixes,
              tracks, and eventually shows. Thanks for being here early.
            </p>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-gradient-to-br from-purple/20 via-background to-cyan/20 p-8">
          <div className="flex h-full w-full items-center justify-center rounded bg-background/60">
            <span className="text-6xl font-black uppercase tracking-tighter text-white text-glow-purple">
              {artist.name}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
