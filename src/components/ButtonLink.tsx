import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-forest-hover",
  secondary: "border border-forest/40 text-forest hover:border-forest hover:bg-forest/5",
  light: "bg-ivory text-forest hover:bg-sand",
  "outline-light": "border border-on-deep/40 text-on-deep hover:border-gold hover:text-gold",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: Props) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-6 text-[0.95rem] font-medium tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
