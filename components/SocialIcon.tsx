import {
  Instagram,
  Youtube,
  Music,
  Cloud,
  Disc,
  Mail,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  instagram: Instagram,
  youtube: Youtube,
  spotify: Music,
  soundcloud: Cloud,
  bandcamp: Disc,
  tiktok: Music,
  email: Mail,
};

interface SocialIconProps {
  platform: keyof typeof iconMap;
  href: string;
  label: string;
}

export default function SocialIcon({ platform, href, label }: SocialIconProps) {
  const Icon = iconMap[platform] ?? Music;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group flex flex-col items-center gap-2 rounded-md border border-border bg-background/60 p-4 transition-all hover:-translate-y-1 hover:border-cyan hover:bg-cyan/10 hover:shadow-[0_0_20px_var(--color-cyan-glow)]"
    >
      <Icon className="h-7 w-7 text-foreground transition-colors group-hover:text-cyan" />
      <span className="text-xs font-semibold uppercase tracking-wide text-muted group-hover:text-cyan">
        {label}
      </span>
    </a>
  );
}
