import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AppShowcase from "@/components/AppShowcase";
import Footer from "@/components/Footer";
import DetailNav from "@/components/DetailNav";
import { typeToBoomConfig } from "@/lib/showcase-configs";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Type to Boom — Type · Crack · Boom | Ozapp Studio",
  description:
    "Type to Boom: her doğru kelimenin patladığı 3D kelime oyunu. Harfleri yaz, çatlat, patlat; 250 bölüm, 8 dil ve sonsuz mod. App Store'da çok yakında.",
};

export default function TypeToBoomPage() {
  return (
    <main>
      <Nav />
      <AppShowcase config={typeToBoomConfig} />
      <nav className="mx-auto max-w-3xl px-4 pb-10 flex justify-center gap-6 text-sm text-fg-muted">
        <Link href="/apps/typetoboom/support/" className="hover:text-fg transition-colors">Support · Destek</Link>
        <Link href="/apps/typetoboom/privacy/" className="hover:text-fg transition-colors">Privacy · Gizlilik</Link>
      </nav>
      <DetailNav
        nextHref="/apps/sillionairecity/"
        nextName="Sillionaire City"
        nextIcon="/sillionairecity/icon.png"
      />
      <Footer />
    </main>
  );
}
