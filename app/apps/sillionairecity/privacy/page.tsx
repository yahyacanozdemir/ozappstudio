import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SillionaireLegal from "@/components/SillionaireLegal";

export const metadata: Metadata = {
  title: "Sillionaire City — Privacy Policy | Ozapp Studio",
  description: "Sillionaire City gizlilik politikası / privacy policy.",
};

export default function Page() {
  return (
    <main>
      <Nav />
      <SillionaireLegal page="privacy" />
      <Footer />
    </main>
  );
}
