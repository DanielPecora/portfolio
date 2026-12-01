import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "outline";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-bg font-semibold hover:bg-accent-hover",
  secondary:
    "bg-surface-2 border border-line-strong text-fg font-medium hover:border-subtle",
  outline:
    "border border-accent text-accent font-medium hover:border-accent-hover hover:text-accent-hover",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant };

export function ButtonLink({
  variant = "secondary",
  className = "",
  ...props
}: Props) {
  return (
    <a
      {...props}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 transition-colors ${variants[variant]} ${className}`}
    />
  );
}
