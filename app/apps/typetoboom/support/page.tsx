import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { typeToBoomSupport } from "@/lib/typetoboom-legal";

export const metadata: Metadata = {
  title: "Type to Boom — Support | Ozapp Studio",
  description: "Type to Boom destek ve sık sorulan sorular / Type to Boom support and FAQ.",
};

export default function TypeToBoomSupportPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={typeToBoomSupport}
        kicker={{ tr: "Type to Boom · Destek", en: "Type to Boom · Support" }}
        links={[
          { href: "/apps/typetoboom/privacy/", label: { tr: "Gizlilik Politikası", en: "Privacy Policy" } },
          { href: "/contact/", label: { tr: "İletişim Formu", en: "Contact Form" } },
          { href: "/apps/typetoboom/", label: { tr: "Type to Boom'a dön", en: "Back to Type to Boom" } },
        ]}
      />
      <Footer />
    </main>
  );
}
