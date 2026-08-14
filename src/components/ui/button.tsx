import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
}

const styles: Record<ButtonVariant, string> = {
  primary: "bg-gold text-ink hover:bg-[#c9a32f] focus-visible:outline-gold dark:bg-dark-gold",
  secondary: "bg-ink text-white hover:bg-charcoal focus-visible:outline-ink dark:bg-moon dark:text-ink",
  ghost: "bg-white text-ink ring-1 ring-black/10 hover:ring-black/30 focus-visible:outline-ink dark:bg-night dark:text-moon dark:ring-white/15"
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, styles[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant = "primary",
  href
}: BaseProps & { href: string }) {
  return (
    <Link className={cn(base, styles[variant], className)} href={href}>
      {children}
    </Link>
  );
}
