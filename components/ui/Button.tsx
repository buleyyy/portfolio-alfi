import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean;
  external?: boolean;
  className?: string;
}

export default function Button({
  href,
  children,
  variant = "primary",
  download,
  external,
  className = "",
}: ButtonProps) {
  const base =
    "btn-shine font-display inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[var(--radius-sm)] text-[13px] font-semibold uppercase tracking-[0.12em] transition-all duration-[var(--dur-fast)] group";

  const styles =
    variant === "primary"
      ? "text-white shadow-[var(--shadow-accent)] hover:shadow-[0_0_0_1px_rgba(120,150,255,0.5),0_14px_44px_rgba(70,100,255,0.4),inset_0_1px_0_rgba(255,255,255,0.22)] hover:-translate-y-0.5"
      : "border border-[var(--border-medium)] text-[var(--text-primary)] bg-white/[0.02] hover:border-[rgba(56,214,255,0.5)] hover:bg-[rgba(56,214,255,0.05)] hover:shadow-[0_0_24px_rgba(56,214,255,0.12)] hover:-translate-y-0.5";

  const bg =
    variant === "primary"
      ? { backgroundImage: "var(--accent-gradient)" }
      : undefined;

  return (
    <Link
      href={href}
      style={bg}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${styles} ${className}`}
    >
      {children}
      <span className="transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
