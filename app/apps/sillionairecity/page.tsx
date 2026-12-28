import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SillionaireLanding from "@/components/SillionaireLanding";

export const metadata: Metadata = {
  title: "Sillionaire City — Tycoon Isles | Yozapps",
  description:
    "Sillionaire City: evler kur, dükkânlar aç, denizi doldur ve köprülerle adaları birleştir. Ada ada büyüyen bir şehir imparatorluğu. App Store'da çok yakında.",
  openGraph: { title: "Sillionaire City", images: ["https://ozappstudio.com/sillionairecity/icon.png"] },
};

export default function Page() {
  return (
    <main>
      <Nav />
      <SillionaireLanding />
      <Footer />
    </main>
  );
}
