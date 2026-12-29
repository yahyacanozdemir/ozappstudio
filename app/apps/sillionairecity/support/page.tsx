import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SillionaireLegal from "@/components/SillionaireLegal";

export const metadata: Metadata = {
  title: "Sillionaire City — Support | Ozapp Studio",
  description: "Sillionaire City destek ve sık sorulan sorular / support and FAQ.",
};

export default function Page() {
  return (
    <main>
      <Nav />
      <SillionaireLegal page="support" />
      <Footer />
    </main>
  );
}
