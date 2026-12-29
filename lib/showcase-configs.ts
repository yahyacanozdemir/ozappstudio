import type { ShowcaseConfig } from "@/components/AppShowcase";
import { STORE_LIVE, STORE_URL } from "@/lib/sillionairecity";

export const holesConfig: ShowcaseConfig = {
  id: "holes",
  prefix: "holes",
  letters: "HOLES",
  icon: "/holes/icon.png",
  introPhone: "/holes/raw/1.png",
  featureImages: [
    "/holes/raw/2.png",
    "/holes/raw/4.png",
    "/holes/raw/5.png",
    "/holes/raw/6.png",
  ],
  gallery: [
    "/holes/screen-1.png",
    "/holes/screen-2.png",
    "/holes/screen-3.png",
    "/holes/screen-4.png",
    "/holes/screen-5.png",
    "/holes/screen-6.png",
  ],
  keywords: [
    "balance", "tilt", "escape", "arcade", "reflex", "physics",
    "relax", "one hand", "gyro", "casual", "skill", "levels",
  ],
  stats: [
    { v: 500, s: "+", labelKey: "holes.stat1" },
    { v: 150, s: "+", labelKey: "holes.stat2" },
    { v: 5, s: "", labelKey: "holes.stat3" },
    { v: 100, s: "%", labelKey: "holes.stat4" },
  ],
  storeUrl: "https://apps.apple.com/app/id6838233079",
};

export const oneTapJumpConfig: ShowcaseConfig = {
  id: "onetapjump",
  prefix: "onetapjump",
  letters: "ONE TAP|JUMP",
  icon: "/onetapjump/icon.png",
  introPhone: "/onetapjump/raw/1.png",
  featureImages: [
    "/onetapjump/raw/2.png",
    "/onetapjump/raw/3.png",
    "/onetapjump/raw/4.png",
    "/onetapjump/raw/5.png",
  ],
  gallery: [
    "/onetapjump/screen-1.png",
    "/onetapjump/screen-2.png",
    "/onetapjump/screen-3.png",
    "/onetapjump/screen-4.png",
    "/onetapjump/screen-5.png",
    "/onetapjump/screen-6.png",
  ],
  keywords: [
    "one tap", "jump", "climb", "timing", "combo", "arcade",
    "endless", "one hand", "reflex", "skins", "leaderboard", "minimal",
  ],
  stats: [
    { v: 190, s: "", labelKey: "onetapjump.stat1" },
    { v: 20, s: "", labelKey: "onetapjump.stat2" },
    { v: 8, s: "", labelKey: "onetapjump.stat3" },
    { v: 100, s: "%", labelKey: "onetapjump.stat4" },
  ],
};

export const typeToBoomConfig: ShowcaseConfig = {
  id: "typetoboom",
  prefix: "typetoboom",
  letters: "TYPE|BOOM",
  icon: "/typetoboom/icon.png",
  introPhone: "/typetoboom/raw/1.png",
  featureImages: [
    "/typetoboom/raw/2.png",
    "/typetoboom/raw/3.png",
    "/typetoboom/raw/5.png",
    "/typetoboom/raw/4.png",
  ],
  gallery: [
    "/typetoboom/screen-1.png",
    "/typetoboom/screen-2.png",
    "/typetoboom/screen-3.png",
    "/typetoboom/screen-4.png",
    "/typetoboom/screen-5.png",
    "/typetoboom/screen-6.png",
    "/typetoboom/screen-7.png",
    "/typetoboom/screen-8.png",
  ],
  keywords: [
    "word game", "type", "crack", "boom", "puzzle", "anagram",
    "neon", "endless", "combo", "haptics", "daily streak", "leaderboard",
  ],
  stats: [
    { v: 250, s: "", labelKey: "typetoboom.stat1" },
    { v: 8, s: "", labelKey: "typetoboom.stat2" },
    { v: 2, s: "", labelKey: "typetoboom.stat3" },
    { v: 15, s: "", labelKey: "typetoboom.stat4" },
  ],
  storeUrl: "https://apps.apple.com/app/id6851704711",
};

export const sillionaireCityConfig: ShowcaseConfig = {
  id: "sillionairecity",
  prefix: "sillionairecity",
  letters: "SILLIONAIRE|CITY",
  icon: "/sillionairecity/icon.png",
  introPhone: "/sillionairecity/{lang}/screen-1.jpg",
  featureImages: [
    "/sillionairecity/{lang}/screen-3.jpg",
    "/sillionairecity/{lang}/screen-7.jpg",
    "/sillionairecity/{lang}/screen-6.jpg",
    "/sillionairecity/{lang}/screen-9.jpg",
  ],
  gallery: Array.from({ length: 10 }, (_, i) => `/sillionairecity/{lang}/screen-${i + 1}.jpg`),
  keywords: [
    "city builder", "tycoon", "islands", "bridges", "skyline", "wonders",
    "rent", "advisors", "offline", "millionaire", "billionaire", "sillionaire",
  ],
  stats: [
    { v: 200, s: "+", labelKey: "sillionairecity.stat1" },
    { v: 21, s: "", labelKey: "sillionairecity.stat2" },
    { v: 35, s: "", labelKey: "sillionairecity.stat3" },
    { v: 58, s: "", labelKey: "sillionairecity.stat4" },
  ],
  storeUrl: STORE_LIVE ? STORE_URL : undefined,
};

export const safeotoConfig: ShowcaseConfig = {
  id: "safeoto",
  prefix: "safeoto",
  letters: "SAFE OTO",
  icon: "/safeoto/icon.jpg",
  introPhone: "/safeoto/ss/splash.jpg",
  featureImages: [
    "/safeoto/ss/1.jpg",
    "/safeoto/ss/3.jpg",
    "/safeoto/ss/5.jpg",
    "/safeoto/ss/2.jpg",
  ],
  gallery: [
    "/safeoto/store/cover.jpg",
    "/safeoto/store/1.jpg",
    "/safeoto/store/2.jpg",
    "/safeoto/store/3.jpg",
    "/safeoto/store/4.jpg",
    "/safeoto/store/5.jpg",
    "/safeoto/store/6.jpg",
    "/safeoto/store/7.jpg",
    "/safeoto/store/8.jpg",
    "/safeoto/store/9.jpg",
  ],
  keywords: [
    "ikinci el", "kurumsal", "güvenilir", "karşılaştır", "ekspertiz",
    "favoriler", "fiyat takibi", "tek platform", "safe oto",
  ],
  storeUrl: "https://apps.apple.com/tr/app/safe-oto/id6763045878",
};
