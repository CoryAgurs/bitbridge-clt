import { bookPath } from "@/lib/booking";

type AuditButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "onDark" | "onCopper";
  className?: string;
  href?: string;
};

const variants = {
  primary:
    "bg-copper text-white hover:bg-copper-hover focus-visible:outline-copper",
  onDark:
    "bg-copper text-white hover:bg-copper-hover focus-visible:outline-paper",
  onCopper:
    "bg-navy text-paper hover:bg-navy-deep focus-visible:outline-navy",
};

export function AuditButton({
  children,
  variant = "primary",
  className = "",
  href = bookPath,
}: AuditButtonProps) {
  // A plain <a>, not next/link: /book has its own Content-Security-Policy, which the browser only
  // applies on a full page load.
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 w-full items-center justify-center rounded-md px-6 text-base font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
