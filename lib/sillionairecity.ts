"use client";

import { useEffect } from "react";
import { useLang } from "@/lib/i18n";

// Oyun App Store'da yayına girince true yap: "çok yakında" yerine indirme düğmesi çıkar.
export const STORE_LIVE = false;
export const STORE_ID = "6852478350";
export const STORE_URL = `https://apps.apple.com/app/id${STORE_ID}`;
export const HOME = "/apps/sillionairecity/";

// Oyun bu sayfaları ?lang=xx ile açar. Türkçe dışındaki diller İngilizce görür.
export function useGameLang() {
  const { lang, setLang } = useLang();
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("lang");
    if (asked) setLang(asked === "tr" ? "tr" : "en");
    // yalnızca sayfa açılırken
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return lang;
}
