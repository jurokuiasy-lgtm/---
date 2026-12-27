"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";

/** Floating WhatsApp button — the main way to ask, order and pay. Hidden on the cart (it has its own CTA). */
export function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname.endsWith("/cart")) return null;
  // product & calculator pages have their own sticky bottom bar on phones
  const hideOnPhone = pathname.includes("/product/") || pathname.endsWith("/calculator");
  return (
    <a
      href={whatsappLink("Здравствуйте! У меня вопрос по кровле и стройматериалам.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в WhatsApp"
      className={`group fixed right-4 bottom-20 z-40 ${hideOnPhone ? "hidden md:flex" : "flex"} items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-pop animate-pulse-ring md:right-6 md:bottom-6`}
    >
      <Icon name="whatsapp" size={26} strokeWidth={1.9} />
      <span className="hidden max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 md:inline">
        Написать нам
      </span>
    </a>
  );
}
