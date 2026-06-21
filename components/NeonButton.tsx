import { cn } from "@/lib/cn";

interface NeonButtonProps {
  href?: string;
  variant?: "cyan" | "purple" | "lime";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
}

const variantMap = {
  cyan: "border-cyan text-cyan hover:bg-cyan hover:text-background shadow-[0_0_16px_var(--color-cyan-glow)]",
  purple: "border-purple text-purple hover:bg-purple hover:text-background shadow-[0_0_16px_var(--color-purple-glow)]",
  lime: "border-lime text-lime hover:bg-lime hover:text-background shadow-[0_0_16px_var(--color-lime-glow)]",
};

const sizeMap = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function NeonButton({
  href,
  variant = "cyan",
  size = "md",
  external = false,
  children,
  className,
  type = "button",
}: NeonButtonProps) {
  const classes = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-sm border-2 font-bold uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variantMap[variant],
    sizeMap[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
