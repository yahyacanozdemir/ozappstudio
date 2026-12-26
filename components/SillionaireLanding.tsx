"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HOME, STORE_LIVE, STORE_URL, useGameLang } from "@/lib/sillionairecity";

const TEXT = {
  tr: {
    kicker: "Dördüncü Oyunumuz",
    title: "Milyoner parasını sayar. Sen adalarını say.",
    intro:
      "Boş bir arsa, birkaç dolar ve büyük bir hayal. Evler kur, dükkânlar aç, denizi doldur, köprülerle adaları birleştir ve kendi takımada imparatorluğunu yönet.",
    soon: "App Store'da çok yakında",
    get: "App Store'dan İndir",
    open: "Oyunda Aç",
    openTitle: "Seni oyunda bir yer bekliyor",
    openIntro: "Sillionaire City yüklüyse aşağıdaki düğmeye dokun, doğrudan oraya gidersin.",
    f: [
      ["Kur ve kazan", "Evlerden kira topla, dükkânlarını doğru yere koy. Yapılar yan yana geldikçe birbirini besler."],
      ["21 ada, 20 köprü", "Sisin ardındaki adaları keşfet, köprülerle bağla, istersen aradaki denizi doldur."],
      ["10 danışman", "Kirayı toplayan muhasebeciden inşaatı hızlandıran mimara, ekibini kendin seç."],
      ["100'den fazla yapı", "Bahçeli evlerden gökdelenlere, dünya harikalarına kadar her şey döner, taşınır, büyür."],
    ],
    support: "Destek",
    privacy: "Gizlilik",
    terms: "Koşullar",
  },
  en: {
    kicker: "Our Fourth Game",
    title: "Millionaires count their money. You count your islands.",
    intro:
      "An empty lot, a few dollars and a very big dream. Build homes, open shops, reclaim the sea, join islands with bridges and run an archipelago empire of your own.",
    soon: "Coming soon to the App Store",
    get: "Download on the App Store",
    open: "Open in the Game",
    openTitle: "A place in the game is waiting for you",
    openIntro: "If Sillionaire City is installed, tap the button below to go straight there.",
    f: [
      ["Build and earn", "Collect rent from homes and put your shops in the right place. Neighbouring buildings feed each other."],
      ["21 islands, 20 bridges", "Discover islands behind the mist, connect them with bridges, or fill in the sea between them."],
      ["10 advisors", "From the accountant who collects the rent to the architect who speeds up construction, pick your own team."],
      ["Over 100 buildings", "From garden homes to skyscrapers and world wonders: rotate them, move them, watch them grow."],
    ],
    support: "Support",
    privacy: "Privacy",
    terms: "Terms",
  },
};

export default function SillionaireLanding({ go = false }: { go?: boolean }) {
  const lang = useGameLang();
  const t = TEXT[lang];
  const [place, setPlace] = useState("");

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to") ?? "";
    setPlace(/^[a-z0-9_/-]{1,80}$/i.test(to) ? to.replace(/^\/+|\/+$/g, "") : "home");
  }, []);

  return (
    <section className="relative mx-auto max-w-5xl px-4 pt-32 pb-20">
      <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,var(--glow),transparent_70%)] pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative flex flex-col items-center text-center"
      >
        <Image src="/sillionairecity/icon.png" alt="Sillionaire City" width={128} height={128} priority className="rounded-[28px] shadow-xl shadow-black/15" />
        <p className="mt-8 text-accent font-bold tracking-[0.25em] uppercase text-xs sm:text-sm">SILLIONAIRE CITY · {t.kicker}</p>
        <h1 className="mt-4 max-w-3xl font-display font-bold text-4xl sm:text-6xl tracking-tight text-balance">{go ? t.openTitle : t.title}</h1>
        <p className="mt-5 max-w-2xl text-fg-muted text-base sm:text-lg leading-relaxed">{go ? t.openIntro : t.intro}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {go && (
            <a href={`sillionaire://${place || "home"}`} className="inline-flex items-center rounded-2xl bg-accent px-7 py-4 font-bold text-bg hover:opacity-90 transition-opacity">
              {t.open}
            </a>
          )}
          {STORE_LIVE ? (
            <a href={STORE_URL} className={`inline-flex items-center rounded-2xl px-7 py-4 font-bold transition-opacity hover:opacity-90 ${go ? "border border-border-c bg-bg-elev" : "bg-accent text-bg"}`}>
              {t.get}
            </a>
          ) : (
            <span className="inline-flex items-center rounded-2xl border border-border-c bg-bg-elev px-7 py-4 font-semibold text-fg-muted">{t.soon}</span>
          )}
        </div>
      </motion.div>

      <div className="relative mt-16 flex justify-center gap-4 sm:gap-8">
        {[1, 2].map((n) => (
          <Image
            key={n}
            src={`/sillionairecity/${lang}-${n}.jpg`}
            alt=""
            width={590}
            height={1001}
            className="w-[44%] max-w-[280px] rounded-[32px] border border-border-c shadow-2xl shadow-black/15"
          />
        ))}
      </div>

      <div className="relative mt-16 grid gap-4 sm:grid-cols-2">
        {t.f.map(([h, d]) => (
          <div key={h} className="rounded-3xl border border-border-c bg-bg-elev p-6">
            <h2 className="font-display font-bold text-xl">{h}</h2>
            <p className="mt-2 text-fg-muted leading-relaxed">{d}</p>
          </div>
        ))}
      </div>

      <nav className="relative mt-12 flex justify-center gap-6 text-sm text-fg-muted">
        {(["support", "privacy", "terms"] as const).map((k) => (
          <Link key={k} href={`${HOME}${k}/`} className="hover:text-fg transition-colors">
            {t[k]}
          </Link>
        ))}
      </nav>
    </section>
  );
}
