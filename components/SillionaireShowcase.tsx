"use client";

import AppShowcase from "@/components/AppShowcase";
import { sillionaireCityConfig } from "@/lib/showcase-configs";
import { useGameLang } from "@/lib/sillionairecity";

// Oyun bu sayfayı ?lang=xx ile açabilir; dil seçimi burada yapılır.
export default function SillionaireShowcase() {
  useGameLang();
  return <AppShowcase config={sillionaireCityConfig} />;
}
