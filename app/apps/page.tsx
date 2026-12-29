import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AppTeasers from "@/components/AppTeasers";
import ComingSoon from "@/components/ComingSoon";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Uygulamalar — Ozapp Studio",
  description: "Ozapp Studio uygulamaları: Sillionaire City, Type Boom, Holes, One Tap Jump ve Safe Oto.",
};

export default function AppsPage() {
  return (
    <main className="pt-16">
      <Nav />
      <AppTeasers />
      <ComingSoon />
      <Footer />
    </main>
  );
}
