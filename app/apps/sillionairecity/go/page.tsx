import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SillionaireLanding from "@/components/SillionaireLanding";

// Oyun yüklü değilken bir oyun bağlantısına dokunan kişi buraya gelir (yüklüyse iOS doğrudan oyunu açar).
export const metadata: Metadata = {
  title: "Sillionaire City | Ozapp Studio",
  description: "Sillionaire City'yi aç / Open Sillionaire City.",
  robots: { index: false },
};

export default function Page() {
  return (
    <main>
      <Nav />
      <SillionaireLanding go />
      <Footer />
    </main>
  );
}
