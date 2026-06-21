import { artist } from "@/lib/metadata";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {artist.name}. All rights reserved.
        </p>
        <p className="text-sm text-muted">
          Based in {artist.location}
        </p>
      </div>
    </footer>
  );
}
