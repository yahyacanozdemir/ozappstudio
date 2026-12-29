import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { typeToBoomPrivacy } from "@/lib/typetoboom-legal";

export const metadata: Metadata = {
  title: "Type to Boom — Privacy Policy | Ozapp Studio",
  description: "Type to Boom gizlilik politikası / Type to Boom privacy policy.",
};

export default function TypeToBoomPrivacyPage() {
  return (
    <main>
      <Nav />
      <LegalPage
        docs={typeToBoomPrivacy}
        kicker={{ tr: "Type to Boom · Gizlilik", en: "Type to Boom · Privacy" }}
        links={[
          { href: "/apps/typetoboom/support/", label: { tr: "Destek", en: "Support" } },
          { href: "/contact/", label: { tr: "İletişim Formu", en: "Contact Form" } },
          { href: "/apps/typetoboom/", label: { tr: "Type to Boom'a dön", en: "Back to Type to Boom" } },
        ]}
      />
      <Footer />
    </main>
  );
}
