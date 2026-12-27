import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "navy" | "outline" | "ghost" | "outline-light";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  gold: "bg-gold-gradient text-navy hover:brightness-105 active:brightness-95",
  navy: "bg-navy text-white hover:bg-navy-700",
  outline: "border-[1.5px] border-navy text-navy hover:bg-primary-50",
  ghost: "text-primary hover:bg-primary-50",
  "outline-light": "border-[1.5px] border-white/50 text-white hover:bg-white/10",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13px] rounded-[10px] gap-1.5",
  md: "h-11 px-5 text-[15px] rounded-xl gap-2",
  lg: "h-[52px] px-7 text-[15px] rounded-xl gap-2",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function buttonClass(variant: Variant = "gold", size: Size = "md", extra = "") {
  return `inline-flex items-center justify-center font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${extra}`;
}

export function Button({ variant, size, className, children, ...rest }: Common & ComponentProps<"button">) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, className, children, href, ...rest }: Common & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}
