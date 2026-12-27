import { notFound } from "next/navigation";
import { COUNTRIES, getCountry } from "@/lib/regions";
import { RegionProvider } from "@/lib/region-context";
import { CartProvider } from "@/lib/cart-context";
import { FavoritesProvider } from "@/lib/favorites-context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { CartToast } from "@/components/layout/CartToast";

export function generateStaticParams() {
  return COUNTRIES.flatMap((c) => c.languages.map((lang) => ({ country: c.code, lang })));
}

export default async function RegionLayout({ children, params }: { children: React.ReactNode; params: Promise<{ country: string; lang: string }> }) {
  const { country: code, lang } = await params;
  const country = getCountry(code);
  if (!country || !(country.languages as readonly string[]).includes(lang)) notFound();

  return (
    <RegionProvider countryCode={country.code} lang={lang}>
      <CartProvider>
        <FavoritesProvider>
          <Header />
          <main className="min-h-[50vh] pb-8">{children}</main>
          <Footer base={`/${country.code}/${lang}`} />
          <MobileTabBar />
          <WhatsAppFab />
          <CartToast />
        </FavoritesProvider>
      </CartProvider>
    </RegionProvider>
  );
}
