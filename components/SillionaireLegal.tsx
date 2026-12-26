"use client";

import LegalPage from "@/components/LegalPage";
import { HOME, useGameLang } from "@/lib/sillionairecity";
import { sillionaireCityPrivacy, sillionaireCitySupport, sillionaireCityTerms } from "@/lib/sillionairecity-legal";

const PAGES = {
  privacy: { docs: sillionaireCityPrivacy, label: { tr: "Gizlilik Politikası", en: "Privacy Policy" }, kicker: { tr: "Gizlilik", en: "Privacy" } },
  terms: { docs: sillionaireCityTerms, label: { tr: "Kullanım Koşulları", en: "Terms of Use" }, kicker: { tr: "Koşullar", en: "Terms" } },
  support: { docs: sillionaireCitySupport, label: { tr: "Destek", en: "Support" }, kicker: { tr: "Destek", en: "Support" } },
};

export default function SillionaireLegal({ page }: { page: keyof typeof PAGES }) {
  useGameLang();
  const p = PAGES[page];
  const others = (Object.keys(PAGES) as (keyof typeof PAGES)[]).filter((k) => k !== page);
  // Marka büyük harfle yazılır: Türkçe sayfada "i" harfi "İ" olmasın
  return (
    <LegalPage
      docs={p.docs}
      kicker={{ tr: `SILLIONAIRE CITY · ${p.kicker.tr}`, en: `SILLIONAIRE CITY · ${p.kicker.en}` }}
      links={[
        ...others.map((k) => ({ href: `${HOME}${k}/`, label: PAGES[k].label })),
        { href: HOME, label: { tr: "Sillionaire City'ye dön", en: "Back to Sillionaire City" } },
      ]}
    />
  );
}
