import { SUPPORT_EMAIL, type LegalDoc } from "@/lib/legal";

const mail = SUPPORT_EMAIL;
const date = { tr: "28 Aralık 2026", en: "December 28, 2026" };

// ---------------------------------------------------------------------------
// Sillionaire City metinleri, oyundaki gerçek veri akışına göre yazıldı
// (billionarie-city/native/ios/Sources/Kit.swift, scripts/core/remote.gd):
// Firebase Analytics, Crashlytics, Remote Config, Cloud Messaging, Authentication,
// Firestore, App Check, RevenueCat ve AdMob (yalnızca oyuncu isteyince, kişisel olmayan).
// Sıralama, sohbet ve IDFA yoktur; şehir cihazda durur, oyuncu isterse kullanıcı
// adıyla çevrimiçi kaydeder. Oyuna yeni bir SDK ya da
// çevrimiçi özellik eklenirse bu metni ve App Store "App Privacy" beyanını
// birlikte güncelle.
// ---------------------------------------------------------------------------

export const sillionaireCityPrivacy: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Sillionaire City Gizlilik Politikası",
    intro: `Yürürlük tarihi: ${date.tr}. Bu politika, Ozapp Studio tarafından geliştirilen Sillionaire City mobil oyununun ("Uygulama") hangi verileri neden işlediğini açıklar.`,
    sections: [
      {
        h: "Özet",
        li: [
          "Oynamak için hesap gerekmez; gerçek adınızı, e-postanızı veya telefon numaranızı istemeyiz.",
          "Şehriniz ve ayarlarınız cihazınızda saklanır. Yalnızca siz isterseniz, seçtiğiniz kullanıcı adıyla çevrimiçi kaydedilir.",
          "Reklam yalnızca siz oyun içi ödül için izlemeyi seçince gösterilir ve kişiselleştirilmez. Cihaz reklam kimliğini (IDFA) istemeyiz ve sizi başka uygulama veya sitelerde takip etmeyiz.",
          "Oyunu geliştirmek için anonim kullanım ve çökme verileri işleriz.",
          "Ödemeleri Apple işler; kart bilgilerinizi hiçbir zaman görmeyiz.",
          "Verilerinizi satmayız ve veri simsarlarıyla paylaşmayız.",
        ],
      },
      {
        h: "Biz kimiz?",
        p: [
          `Uygulama, bağımsız bir mobil uygulama stüdyosu olan Ozapp Studio (ozappstudio.com) tarafından geliştirilir ve yayımlanır; bu politikada anlatılan verilerin sorumlusu Ozapp Studio'dur. İletişim: ${mail}`,
        ],
      },
      {
        h: "Cihazınızda saklanan veriler",
        p: [
          "Şehriniz, şehrinize verdiğiniz ad, paranız, altınınız, görevleriniz ve dil, ses, titreşim, bildirim tercihleriniz cihazınızda saklanır. Uygulamayı silerseniz bunlar da silinir. Cihaz yedeklemeniz (örneğin iCloud Yedekleme) açıksa Apple bu dosyaları yedeğinize dahil edebilir.",
          "Çevrimiçi kaydetmediğiniz sürece başka oyuncular şehrinizi görmez.",
        ],
      },
      {
        h: "Çevrimiçi şehir (isteğe bağlı)",
        p: [
          "Kullanıcı adı alırsanız kullanıcı adınız, şehrinizin görünümü (yapılar, yollar, adalar), seviyeniz, paranız, altınınız, nüfusunuz, yapı sayınız ile açılış ve son giriş tarihleriniz Google Firebase'de saklanır. Kullanıcı adınızı bilen oyuncular şehrinizi arayıp gezebilir.",
          "Şehrinize verdiğiniz ad ve satın alma kayıtlarınız şifreli saklanır, diğer oyunculara gösterilmez. Şifrenizi Google Firebase Authentication tutar; veritabanımıza yazılmaz. Bir oyuncuyu şikayet ederseniz şikayetiniz inceleme için saklanır.",
          "Kullanıcı adı olarak gerçek adınızı kullanmamanızı öneririz. Çevrimiçi şehrinizi oyundan istediğiniz an silebilirsiniz.",
        ],
      },
      {
        h: "Üçüncü taraf hizmetler ve işledikleri veriler",
        li: [
          "Google Firebase Analytics: oyun içi olaylar (örneğin açılan ekranlar, kurulan yapı türleri, seviye, görev ve mağaza hareketleri), oyuncu durumu özeti (seviye aralığı, ada ve danışman sayısı, satın alma yapılıp yapılmadığı), satın alınan ürün ve tutarı, cihaz modeli, işletim sistemi sürümü, dil, IP adresinden türetilen yaklaşık konum (ülke/şehir düzeyi) ve rastgele üretilen bir uygulama kimliği. Amaç: oyunu ve dengesini iyileştirmek.",
          "Google Firebase Crashlytics: çökme ve hata raporları, hatadan önceki oyun adımları, cihaz ve sürüm bilgisi, rastgele bir kurulum kimliği. Amaç: hataları bulup düzeltmek.",
          "Google Firebase Remote Config ve Installations: oyun ayarlarını uzaktan güncellemek ve zorunlu güncellemeleri bildirmek için kullanılan bir kurulum kimliği.",
          "Google Firebase Cloud Messaging: bildirimlere izin verirseniz, bildirimleri ulaştırmak için bir cihaz bildirim anahtarı ve oyun diliniz.",
          "Google Firebase Authentication, Cloud Firestore ve App Check: çevrimiçi şehri seçerseniz rastgele bir hesap kimliği, yukarıdaki şehir bilgileri ve isteğin gerçekten oyundan geldiğini gösteren bir cihaz doğrulaması.",
          "Google AdMob: reklam izlemeyi seçerseniz cihaz bilgisi, IP adresi ve reklam etkileşimleri. Reklamlar kişiselleştirilmemiş olarak istenir. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de reklam onayınız Google'ın onay penceresiyle alınır.",
          "RevenueCat: uygulama içi satın alımları doğrulamak ve geri yüklemek için anonim bir kullanıcı kimliği ve satın alma geçmişi (ürün, tarih, fiyat). Ödemeyi Apple işler.",
        ],
        p: [
          "Bu hizmetler verileri kendi gizlilik politikalarına göre işler: Google (policies.google.com/privacy), RevenueCat (revenuecat.com/privacy).",
        ],
      },
      {
        h: "Hukuki sebepler",
        li: [
          "Bildirimler ve onay istenen ülkelerde reklamlar: izniniz. Dilediğiniz an geri alabilirsiniz.",
          "Çevrimiçi şehir: istediğiniz hizmeti sunmak.",
          "Kullanım ölçümü ve çökme raporları: oyunu iyileştirme ve güvenli çalıştırma konusundaki meşru menfaatimiz.",
          "Satın alma doğrulama ve geri yükleme: istediğiniz hizmeti sunmak, yani sizinle aramızdaki sözleşmenin ifası.",
        ],
      },
      {
        h: "Seçenekleriniz",
        li: [
          "Reklam izlemek zorunda değilsiniz. Reklam onayı istenen ülkelerde kararınızı Uygulamanın Ayarlar › Reklam Tercihleri bölümünden değiştirebilirsiniz.",
          "Bildirimleri Uygulamanın Ayarlar ekranından ya da iOS Ayarlar › Bildirimler bölümünden kapatabilirsiniz.",
          "Uygulamayı sildiğinizde cihazdaki şehriniz silinir; çevrimiçi kaydettiyseniz çevrimiçi kopya kalır. Onu da silmek için Uygulamayı kaldırmadan önce oyundan çevrimiçi şehrinizi silin ya da bize yazın.",
        ],
      },
      {
        h: "Saklama ve güvenlik",
        p: [
          "Kullanım ve çökme verileri rastgele kimliklere bağlıdır ve sağlayıcıların saklama sürelerine göre tutulur. Veriler şifreli bağlantılarla aktarılır ve sağlayıcıların ülkeniz dışındaki sunucularında işlenebilir.",
        ],
      },
      {
        h: "Çocuklar",
        p: [
          "Uygulama 13 yaş altı çocuklara yönelik değildir ve bilerek onlardan kişisel veri toplamayız. Böyle bir verinin toplandığını öğrenirsek sileriz.",
        ],
      },
      {
        h: "Haklarınız ve veri silme",
        p: [
          `KVKK, GDPR ve benzeri yasalar kapsamındaki erişim, düzeltme, silme veya itiraz haklarınız için ${mail} adresine yazın. Kimlikler sizinle doğrudan ilişkili olmadığından kaydınızı bulabilmemiz için ek bilgi (örneğin satın alma tarihi) paylaşmanız gerekebilir.`,
          "Bulunduğunuz ülkenin veri koruma kurumuna şikâyette bulunma hakkınız da vardır.",
        ],
      },
      {
        h: "Değişiklikler ve iletişim",
        p: [
          `Bu politikayı güncelleyebiliriz; geçerli sürüm her zaman bu sayfada, yukarıdaki yürürlük tarihiyle yer alır. Sorularınız için: ${mail}`,
        ],
      },
    ],
  },
  en: {
    title: "Sillionaire City Privacy Policy",
    intro: `Effective date: ${date.en}. This policy explains what data the Sillionaire City mobile game ("the App"), developed by Ozapp Studio, processes and why.`,
    sections: [
      {
        h: "Summary",
        li: [
          "No account is required to play; we never ask for your real name, email or phone number.",
          "Your city and settings are stored on your device. They are saved online, under a username you choose, only if you want to.",
          "Ads are shown only when you choose to watch one for an in-game reward, and they are not personalized. We do not ask for your device's advertising identifier (IDFA) and do not track you across other apps or websites.",
          "We process anonymous usage and crash data to improve the game.",
          "Payments are processed by Apple; we never see your card details.",
          "We do not sell your data or share it with data brokers.",
        ],
      },
      {
        h: "Who we are",
        p: [
          `The App is developed and published by Ozapp Studio (ozappstudio.com), an independent mobile app studio, which is the data controller for the data described in this policy. Contact: ${mail}`,
        ],
      },
      {
        h: "Data stored on your device",
        p: [
          "Your city, the name you give it, your cash, gold and missions, and your language, sound, haptics and notification preferences are stored on your device. They are deleted when you delete the App. If your device backup (for example iCloud Backup) is on, Apple may include these files in your backup.",
          "Other players cannot see your city unless you save it online.",
        ],
      },
      {
        h: "Online city (optional)",
        p: [
          "If you take a username, your username, the look of your city (buildings, roads, islands), your level, cash, gold, population, number of buildings, and your start and last visit dates are stored in Google Firebase. Players who know your username can look up and visit your city.",
          "The name you give your city and your purchase records are stored encrypted and are not shown to other players. Your password is kept by Google Firebase Authentication and is not written to our database. If you report a player, your report is kept for review.",
          "We recommend not using your real name as a username. You can delete your online city from the game at any time.",
        ],
      },
      {
        h: "Third-party services and the data they process",
        li: [
          "Google Firebase Analytics: in-game events (e.g. screens opened, types of buildings placed, level, mission and store activity), a summary of player state (level range, number of islands and advisors, whether a purchase was made), purchased product and amount, device model, OS version, language, approximate location derived from the IP address (country/city level) and a randomly generated app identifier. Purpose: improving the game and its balance.",
          "Google Firebase Crashlytics: crash and error reports, the in-game steps before an error, device and version information, and a random installation identifier. Purpose: finding and fixing bugs.",
          "Google Firebase Remote Config and Installations: an installation identifier used to update game settings remotely and announce required updates.",
          "Google Firebase Cloud Messaging: if you allow notifications, a device push token and your game language, used to deliver them.",
          "Google Firebase Authentication, Cloud Firestore and App Check: if you choose the online city, a random account identifier, the city information above, and a device check showing that requests really come from the game.",
          "Google AdMob: if you choose to watch an ad, device information, IP address and ad interactions. Ads are requested as non-personalized. In the European Economic Area, the UK and Switzerland your ad consent is collected through Google's consent form.",
          "RevenueCat: an anonymous user identifier and purchase history (product, date, price) to validate and restore in-app purchases. Payments are processed by Apple.",
        ],
        p: [
          "These services process data under their own privacy policies: Google (policies.google.com/privacy), RevenueCat (revenuecat.com/privacy).",
        ],
      },
      {
        h: "Legal bases",
        li: [
          "Notifications, and ads in countries where consent is required: your consent. You can withdraw it at any time.",
          "Online city: providing the service you request.",
          "Usage measurement and crash reports: our legitimate interest in improving the game and keeping it running safely.",
          "Purchase validation and restoring purchases: providing the service you request, i.e. performance of our contract with you.",
        ],
      },
      {
        h: "Your choices",
        li: [
          "You never have to watch an ad. In countries where ad consent is required, you can change your decision in the App under Settings › Ad Choices.",
          "You can turn off notifications on the App's Settings screen or in iOS Settings › Notifications.",
          "Deleting the App deletes your city from the device; if you saved it online, the online copy remains. To remove that too, delete your online city in the game before removing the App, or write to us.",
        ],
      },
      {
        h: "Retention and security",
        p: [
          "Usage and crash data are linked to random identifiers and kept according to each provider's retention periods. Data is transferred over encrypted connections and may be processed on providers' servers outside your country.",
        ],
      },
      {
        h: "Children",
        p: [
          "The App is not directed to children under 13 and we do not knowingly collect personal data from them. If we learn that such data was collected, we will delete it.",
        ],
      },
      {
        h: "Your rights and data deletion",
        p: [
          `To exercise your rights of access, correction, deletion or objection under GDPR and similar laws, contact ${mail}. Because identifiers are not directly linked to you, you may need to share details that help us find your record (e.g. a purchase date).`,
          "You also have the right to lodge a complaint with your local data protection authority.",
        ],
      },
      {
        h: "Changes and contact",
        p: [
          `We may update this policy; the current version is always available on this page with its effective date shown above. Questions: ${mail}`,
        ],
      },
    ],
  },
};

export const sillionaireCityTerms: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Sillionaire City Kullanım Koşulları",
    intro: `Yürürlük tarihi: ${date.tr}. Bu koşullar, Ozapp Studio tarafından geliştirilen Sillionaire City mobil oyununu ("Uygulama") kullanımınız için geçerlidir. Uygulamayı kullanarak bu koşulları kabul edersiniz.`,
    sections: [
      {
        h: "Lisans",
        p: [
          "Uygulamayı kendi cihazlarınızda, kişisel ve ticari olmayan amaçla kullanmanız için size sınırlı, devredilemez bir lisans veririz. Uygulamayı App Store'dan indirdiyseniz Apple'ın Standart Son Kullanıcı Lisans Sözleşmesi de geçerlidir (apple.com/legal/internet-services/itunes/dev/stdeula).",
        ],
      },
      {
        h: "Oyun içi para ve altın",
        li: [
          "Oyundaki para, altın, yapılar ve diğer öğeler yalnızca Uygulama içinde kullanılır; gerçek parayla karşılığı yoktur, nakde çevrilemez ve başkasına devredilemez.",
          "Uygulama ücretsiz oynanabilir. Altın ve para paketleri isteğe bağlı uygulama içi satın alımlardır.",
          "Oyun dengesini korumak için fiyatları, ödülleri ve içerikleri güncelleyebiliriz.",
        ],
      },
      {
        h: "Satın alımlar ve iadeler",
        p: [
          "Ödemeler Apple hesabınız üzerinden Apple tarafından alınır. İade talepleri reportaproblem.apple.com adresinden Apple'a yapılır. Yasal tüketici haklarınız saklıdır.",
          "Altın ve para paketleri tüketilebilir ürünlerdir; harcandıktan sonra geri yüklenmez. Kurucu Paketi bir kez alınabilir.",
        ],
      },
      {
        h: "Şehriniz",
        p: [
          "Şehriniz yalnızca cihazınızda saklanır. Uygulamayı siler veya cihaz yedeği olmadan cihaz değiştirirseniz şehrinizi geri getiremeyiz.",
        ],
      },
      {
        h: "Yapılmaması gerekenler",
        li: [
          "Uygulamayı kopyalamak, satmak, kaynak koduna dönüştürmeye çalışmak veya korumalarını aşmak.",
          "Satın alma sistemini kötüye kullanmak veya Uygulamayı yasalara aykırı biçimde kullanmak.",
        ],
      },
      {
        h: "Fikri haklar",
        p: [
          "Uygulamanın adı, görselleri, metinleri ve kodu Ozapp Studio'ya veya lisans verenlerine aittir. Oyundaki kişiler, kurumlar ve şehirler kurgusaldır.",
        ],
      },
      {
        h: "Sorumluluk",
        p: [
          "Uygulamayı özenle geliştiririz, ancak kesintisiz veya hatasız çalışacağını garanti edemeyiz. Yasaların izin verdiği ölçüde, Uygulamanın kullanımından doğan dolaylı zararlardan sorumlu değiliz. Bu madde, yasayla sınırlandırılamayan sorumlulukları ve tüketici haklarınızı etkilemez.",
        ],
      },
      {
        h: "Değişiklikler ve iletişim",
        p: [
          `Bu koşulları güncelleyebiliriz; geçerli sürüm her zaman bu sayfada yer alır. Sorularınız için: ${mail}`,
        ],
      },
    ],
  },
  en: {
    title: "Sillionaire City Terms of Use",
    intro: `Effective date: ${date.en}. These terms apply to your use of the Sillionaire City mobile game ("the App"), developed by Ozapp Studio. By using the App you accept these terms.`,
    sections: [
      {
        h: "License",
        p: [
          "We grant you a limited, non-transferable license to use the App on your own devices for personal, non-commercial purposes. If you downloaded the App from the App Store, Apple's Standard End User License Agreement also applies (apple.com/legal/internet-services/itunes/dev/stdeula).",
        ],
      },
      {
        h: "In-game cash and gold",
        li: [
          "Cash, gold, buildings and other items in the game can only be used inside the App; they have no real-money value, cannot be exchanged for cash and cannot be transferred to others.",
          "The App is free to play. Gold and cash packs are optional in-app purchases.",
          "We may update prices, rewards and content to keep the game balanced.",
        ],
      },
      {
        h: "Purchases and refunds",
        p: [
          "Payments are charged by Apple through your Apple account. Refund requests are made to Apple at reportaproblem.apple.com. Your statutory consumer rights are not affected.",
          "Gold and cash packs are consumable; they cannot be restored once spent. The Founder Pack can be bought once.",
        ],
      },
      {
        h: "Your city",
        p: [
          "Your city is stored only on your device. If you delete the App, or change devices without a device backup, we cannot bring your city back.",
        ],
      },
      {
        h: "What you may not do",
        li: [
          "Copy or sell the App, try to extract its source code, or bypass its protections.",
          "Abuse the purchase system or use the App in an unlawful way.",
        ],
      },
      {
        h: "Intellectual property",
        p: [
          "The App's name, artwork, texts and code belong to Ozapp Studio or its licensors. The people, companies and cities in the game are fictional.",
        ],
      },
      {
        h: "Liability",
        p: [
          "We build the App with care, but we cannot guarantee that it will always run without interruption or error. To the extent permitted by law, we are not liable for indirect damages arising from the use of the App. This does not affect liability that cannot be limited by law or your consumer rights.",
        ],
      },
      {
        h: "Changes and contact",
        p: [
          `We may update these terms; the current version is always available on this page. Questions: ${mail}`,
        ],
      },
    ],
  },
};

export const sillionaireCitySupport: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Sillionaire City Destek",
    intro: `Bir sorun mu yaşıyorsunuz ya da öneriniz mi var? Aşağıdaki sık sorulan sorulara göz atın veya bize ${mail} adresinden yazın. Genellikle 2 iş günü içinde yanıt veririz.`,
    sections: [
      {
        h: "Nasıl para kazanırım?",
        p: [
          "Evler kiracılardan, dükkânlar çevredeki müşterilerden kazanır. Evlere sözleşme seçin, süre dolunca kirayı toplayın. Dükkânların yakınında ne kadar çok insan oturursa kazanç o kadar artar. Dekorlar çevrelerindeki yapıların gelirini yükseltir.",
          "Danışman dersini yeniden görmek için oyun menüsündeki Ders düğmesine dokunun.",
        ],
      },
      {
        h: "Altın ne işe yarar, nasıl kazanılır?",
        p: [
          "Altın; inşaatı hemen bitirmek, bazı danışmanları işe almak ve özel yapılar için kullanılır. Seviye atlayarak, görevleri ve günlük ödülleri toplayarak kazanılır ya da mağazadan satın alınır.",
        ],
      },
      {
        h: "Satın alımım görünmüyor",
        p: [
          "Mağazanın altındaki satın alımları geri yükleme seçeneğine dokunun ve satın almayı yaptığınız Apple hesabıyla giriş yaptığınızdan emin olun. Ödemeniz onay bekliyorsa paket, onaydan sonra kendiliğinden eklenir.",
          "Sorun sürerse satın alma tarihini ve Apple makbuzundaki sipariş numarasını bize gönderin.",
        ],
      },
      {
        h: "Şehrimi yeni telefonuma taşıyabilir miyim?",
        p: [
          "Şehriniz cihazınızda saklanır. Yeni iPhone'unuzu eski cihazınızdan ya da iCloud yedeğinden kurarsanız şehriniz de gelir. Uygulamayı yedeksiz silerseniz şehriniz geri getirilemez.",
        ],
      },
      {
        h: "Dili, sesi veya bildirimleri değiştirmek istiyorum",
        p: ["Oyundaki Ayarlar ekranından dil, müzik, efekt, titreşim ve bildirimleri değiştirebilirsiniz."],
      },
      {
        h: "Bağlantı oyunu açmıyor",
        p: [
          "Oyunun yüklü ve güncel olduğundan emin olun. Bazı uygulamalar bağlantıları kendi tarayıcısında açar; bağlantıyı Safari'de açıp sayfadaki Oyunda Aç düğmesine dokunun.",
        ],
      },
      {
        h: "İade",
        p: ["Uygulama içi satın alımları Apple işlediği için iade talepleri reportaproblem.apple.com üzerinden yapılır."],
      },
      {
        h: "Bize ulaşın",
        p: [`E-posta: ${mail}`, "Lütfen cihaz modelinizi, iOS sürümünüzü, oyun sürümünü ve sorunu kısaca belirtin."],
      },
    ],
  },
  en: {
    title: "Sillionaire City Support",
    intro: `Having trouble or have a suggestion? Check the FAQ below or email us at ${mail}. We usually reply within 2 business days.`,
    sections: [
      {
        h: "How do I earn money?",
        p: [
          "Homes earn from tenants, shops earn from customers nearby. Choose a contract for each home and collect the rent when it is due. The more people live near a shop, the more it earns. Decorations raise the income of the buildings around them.",
          "To see the advisor's lesson again, tap Lesson in the game menu.",
        ],
      },
      {
        h: "What is gold for and how do I get it?",
        p: [
          "Gold finishes construction instantly, hires some advisors and buys special buildings. You earn it by levelling up and by collecting missions and daily rewards, or you can buy it in the store.",
        ],
      },
      {
        h: "I can't see my purchase",
        p: [
          "Tap the restore purchases option at the bottom of the store and make sure you are signed in with the Apple account you used to buy. If your payment is waiting for approval, the pack is added by itself once it is approved.",
          "If the problem continues, send us the purchase date and the order number on your Apple receipt.",
        ],
      },
      {
        h: "Can I move my city to a new phone?",
        p: [
          "Your city is stored on your device. If you set up your new iPhone from your old device or from an iCloud backup, your city comes along. If you delete the App without a backup, your city cannot be brought back.",
        ],
      },
      {
        h: "I want to change the language, sound or notifications",
        p: ["You can change the language, music, effects, haptics and notifications on the game's Settings screen."],
      },
      {
        h: "A link doesn't open the game",
        p: [
          "Make sure the game is installed and up to date. Some apps open links in their own browser; open the link in Safari and tap Open in the Game on the page.",
        ],
      },
      {
        h: "Refunds",
        p: ["Because Apple processes in-app purchases, refund requests are made at reportaproblem.apple.com."],
      },
      {
        h: "Contact us",
        p: [`Email: ${mail}`, "Please tell us your device model, iOS version, game version and a short description of the problem."],
      },
    ],
  },
};
