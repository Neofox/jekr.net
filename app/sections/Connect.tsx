import SocialIcon from "@/components/SocialIcon";
import { artist } from "@/lib/metadata";

export default function Connect() {
  return (
    <section id="connect" className="px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan">
          Connect
        </p>
        <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
          Hit Me Up
        </h2>
        <p className="mt-4 text-lg text-muted">
          For now everything goes through Instagram — follows, DMs, mixes, and
          updates.
        </p>

        <div className="mt-10 flex justify-center">
          <SocialIcon
            platform="instagram"
            href={artist.links.instagram}
            label="@le_jekr"
          />
        </div>
      </div>
    </section>
  );
}
