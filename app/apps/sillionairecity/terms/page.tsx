import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SillionaireLegal from "@/components/SillionaireLegal";

export const metadata: Metadata = {
  title: "Sillionaire City — Terms of Use | Ozapp Studio",
  description: "Sillionaire City kullanım koşulları / terms of use.",
};

export default function Page() {
  return (
    <main>
      <Nav />
      <SillionaireLegal page="terms" />
      <Footer />
    </main>
  );
}
