import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md";

const styles: Record<Variant, string> = {
  primary: "bg-accent text-accent-contrast hover:bg-accent-hover border border-transparent",
  outline: "bg-surface text-ink border border-line hover:border-line-strong hover:bg-surface-muted/60",
  ghost: "bg-transparent text-ink hover:bg-surface-muted border border-transparent",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-[4px] font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-45 cursor-pointer";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = "outline", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(base, styles[variant], sizes[size], className)} {...props} />;
}

interface LinkButtonProps {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function LinkButton({ href, variant = "primary", size = "md", className, children }: LinkButtonProps) {
  return (
    <Link href={href} className={cn(base, styles[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}
