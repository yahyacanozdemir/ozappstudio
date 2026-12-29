import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { typeToBoomPrivacy } from "@/lib/typetoboom-legal";

export const metadata: Metadata = {
  title: "Type Boom — Privacy Policy | Ozapp Studio",
  description: "Type Boom gizlilik politikası / Type Boom privacy policy.",
};

export default function TypeToBoomPrivacyPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={typeToBoomPrivacy}
        kicker={{ tr: "Type Boom · Gizlilik", en: "Type Boom · Privacy" }}
        links={[
          { href: "/apps/typetoboom/support/", label: { tr: "Destek", en: "Support" } },
          { href: "/contact/", label: { tr: "İletişim Formu", en: "Contact Form" } },
          { href: "/apps/typetoboom/", label: { tr: "Type Boom'a dön", en: "Back to Type Boom" } },
        ]}
      />
      <Footer />
    </main>
  );
}
