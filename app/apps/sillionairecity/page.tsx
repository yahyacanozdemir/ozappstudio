import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DetailNav from "@/components/DetailNav";
import SillionaireShowcase from "@/components/SillionaireShowcase";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sillionaire City — Tycoon Isles | Ozapp Studio",
  description:
    "Sillionaire City: evler kur, dükkânlar aç, denizi doldur ve köprülerle adaları birleştir. Ada ada büyüyen bir şehir imparatorluğu. App Store'da çok yakında.",
  openGraph: { title: "Sillionaire City", images: ["https://ozappstudio.com/sillionairecity/icon.png"] },
};

export default function Page() {
  return (
    <main>
      <Nav />
      <SillionaireShowcase />
      <nav className="mx-auto max-w-3xl px-4 pb-10 flex flex-wrap justify-center gap-6 text-sm text-fg-muted">
        <Link href="/apps/sillionairecity/support/" className="hover:text-fg transition-colors">Support · Destek</Link>
        <Link href="/apps/sillionairecity/privacy/" className="hover:text-fg transition-colors">Privacy · Gizlilik</Link>
        <Link href="/apps/sillionairecity/terms/" className="hover:text-fg transition-colors">Terms · Koşullar</Link>
      </nav>
      <DetailNav
        nextHref="/apps/typetoboom/"
        nextName="Type Boom"
        nextIcon="/typetoboom/icon.png"
      />
      <Footer />
    </main>
  );
}
