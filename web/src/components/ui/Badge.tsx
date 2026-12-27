import type { BadgeTone } from "@/lib/mock/catalog";

const TONES: Record<BadgeTone, string> = {
  gold: "bg-gold-gradient text-navy",
  sale: "bg-danger text-white",
  new: "bg-primary text-white",
  pro: "bg-navy text-gold-light",
};

export function Badge({ tone, children, className = "" }: { tone: BadgeTone; children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${TONES[tone]} ${className}`}>{children}</span>;
}
