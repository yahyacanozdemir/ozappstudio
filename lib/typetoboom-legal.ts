import { SUPPORT_EMAIL, TYPETOBOOM_POLICY_DATE, type LegalDoc } from "@/lib/legal";

const mail = SUPPORT_EMAIL;
const date = TYPETOBOOM_POLICY_DATE;

// ---------------------------------------------------------------------------
// Type to Boom Gizlilik Politikası — uygulamadaki gerçek veri akışına göre yazıldı
// (ozwords/TypeToBoom/Services):
// Firebase Analytics, Crashlytics, Remote Config, Cloud Messaging,
// Firebase Anonymous Auth + Firestore (dünya sıralaması ve oyuncu şikâyetleri),
// Google AdMob (+ ATT / UMP), RevenueCat (+ Apple AdServices ilişkilendirmesi).
// One Tap Jump'tan farklar: sıralama kaydı uygulama içinden SİLİNEMEZ (yalnızca
// e-posta talebiyle) ve takma ad / ülke / en iyi sonuç Keychain'de tutulduğu için
// uygulama silinse de cihazda kalır. Uygulamaya silme seçeneği eklenirse ya da SDK
// değişirse bu metni ve App Store "App Privacy" beyanını birlikte güncelle.
// ---------------------------------------------------------------------------

export const typeToBoomPrivacy: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Type to Boom Gizlilik Politikası",
    intro: `Yürürlük tarihi: ${date.tr}. Bu politika, Ozapp Studio tarafından geliştirilen ve App Store'da "Type Boom" adıyla yer alan Type to Boom mobil oyununun ("Uygulama") hangi verileri neden işlediğini açıklar.`,
    sections: [
      {
        h: "Özet",
        li: [
          "Hesap oluşturmanız gerekmez; gerçek adınızı, e-postanızı veya telefon numaranızı istemeyiz.",
          "Oyun ilerlemeniz ve ayarlarınız cihazınızda saklanır.",
          "Dünya sıralaması isteğe bağlıdır; sonsuz modda sonuç kaydederseniz seçtiğiniz takma ad, ülke, bulduğunuz kelime sayısı ve süreniz diğer oyunculara gösterilir.",
          "Reklam kişiselleştirme için cihaz reklam kimliği (IDFA) yalnızca Uygulama Takip Şeffaflığı (ATT) izni verirseniz kullanılır.",
          "Ödemeleri Apple işler; kart bilgilerinizi hiçbir zaman görmeyiz.",
          "Verilerinizi satmayız ve veri simsarlarıyla paylaşmayız.",
        ],
      },
      {
        h: "Veri sorumlusu",
        p: [
          `Uygulama, bağımsız mobil uygulama stüdyosu Ozapp Studio (ozappstudio.com) tarafından geliştirilir ve yayınlanır. Bu politika kapsamındaki veriler bakımından veri sorumlusu Ozapp Studio'dur. İletişim: ${mail}`,
        ],
      },
      {
        h: "Cihazınızda saklanan veriler",
        p: [
          "Her dildeki bölüm ilerlemeniz, elmas bakiyeniz, günlük seriniz, engellediğiniz oyuncular ile dil, ses, titreşim, neon mod ve bildirim tercihleriniz cihazınızda yerel olarak tutulur; Uygulamayı sildiğinizde bu veriler de silinir.",
          "Sıralama profiliniz (takma ad ve ülke) ile en iyi sonsuz mod sonucunuz cihazınızın güvenli deposunda (iOS Anahtar Zinciri) tutulur. Bu bilgiler iCloud'a eşitlenmez, ancak Uygulamayı silip yeniden yüklediğinizde cihazınızda kalmaya devam edebilir.",
        ],
      },
      {
        h: "Dünya sıralaması (isteğe bağlı)",
        p: [
          "Sıralama ekranını veya profil oluşturma penceresini açtığınızda, Uygulama sizin için Firebase Authentication üzerinden anonim bir kullanıcı kimliği oluşturabilir. Sonsuz modda yeni bir en iyi sonuç kaydettiğinizde Google Cloud Firestore'a şunlar yazılır: anonim kimliğiniz, seçtiğiniz takma ad, seçtiğiniz ülke, bulduğunuz kelime sayısı, süreniz, kayıt zamanı ve platform (iOS). Takma adınız, ülkeniz, kelime sayınız ve süreniz diğer oyunculara herkese açık olarak gösterilir.",
          "Gerçek adınızı veya sizi tanımlayabilecek bir bilgiyi takma ad olarak kullanmamanızı öneririz. Uygunsuz takma adlar filtrelenir; saldırgan adları sıralamadan gizleme veya kaldırma hakkımız saklıdır.",
          `Sıralama kaydınızın silinmesini istediğiniz an ${mail} adresine takma adınızı, ülkenizi ve sonucunuzu yazarak talep edebilirsiniz.`,
        ],
      },
      {
        h: "Oyuncu şikâyetleri",
        p: [
          "Sıralamadaki bir oyuncuyu şikâyet ederseniz, incelememiz için sizin ve şikâyet edilen oyuncunun anonim kimlikleri, oyuncunun takma adı ve sonucu, seçtiğiniz neden ve şikâyet zamanı Firestore'a kaydedilir. Şikâyetler diğer oyunculara gösterilmez. Bir oyuncuyu engellemek ise yalnızca kendi cihazınızı etkiler ve bize gönderilmez.",
        ],
      },
      {
        h: "Üçüncü taraf hizmetler ve topladıkları veriler",
        li: [
          "Google Firebase Analytics: uygulama içi kullanım olayları (ör. ekran görüntüleme, bölüm başlatma/bitirme, ipucu, reklam ve mağaza etkileşimleri), oyun tercihleri, ulaşılan bölüm ve elmas aralığı gibi özet bilgiler, sıralama profilinde seçilen ülke, cihaz modeli, işletim sistemi sürümü, dil, yaklaşık konum (IP'den ülke/şehir düzeyinde) ve rastgele oluşturulan bir kullanıcı kimliği. Amaç: oyunu ve dengesini iyileştirmek.",
          "Google Firebase Crashlytics: çökme raporları, hata kayıtları, cihaz/sürüm bilgisi ve aynı rastgele kullanıcı kimliği. Amaç: hataları bulup düzeltmek.",
          "Google Firebase Remote Config ve Installations: oyun ayarlarını uzaktan güncellemek için bir kurulum kimliği.",
          "Google Firebase Cloud Messaging: bildirimlere izin verirseniz bildirim gönderebilmek için cihaz bildirim jetonu.",
          "Google Firebase Authentication ve Cloud Firestore: yukarıda açıklanan anonim kimlik, sıralama ve şikâyet verileri.",
          "Google AdMob: reklam göstermek için cihaz bilgisi, IP adresi ve reklam etkileşimleri; ATT izni verirseniz reklam kimliği (IDFA) ile kişiselleştirilmiş reklam. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de reklam onayınız Google'ın onay penceresiyle (UMP) alınır.",
          "RevenueCat: uygulama içi satın almaları doğrulamak ve geri yüklemek için anonim kullanıcı kimlikleri ile satın alma geçmişi (ürün, tarih, fiyat). Ayrıca Uygulamanın bir Apple Search Ads reklamı üzerinden yüklenip yüklenmediğini anlamak için Apple'ın AdServices ilişkilendirme jetonu ve Firebase uygulama örneği kimliği. Ödeme Apple tarafından işlenir.",
        ],
        p: [
          "Bu hizmetler verileri kendi gizlilik politikalarına göre işler: Google (policies.google.com/privacy), RevenueCat (revenuecat.com/privacy).",
          "Google'ın, hizmetlerini kullanan uygulamalardan gelen bilgileri nasıl kullandığını policies.google.com/technologies/partner-sites adresinden, reklam kişiselleştirme tercihlerinizi adssettings.google.com adresinden inceleyebilirsiniz.",
        ],
      },
      {
        h: "Arkadaşa Sor",
        p: [
          "Arkadaşa Sor özelliği, oyun ekranının görüntüsünü ve hazır bir metni iOS paylaşım penceresiyle açar. Neyi, kiminle paylaşacağınıza siz karar verirsiniz; kişilerinize erişmeyiz ve paylaşılan içerik bize gönderilmez.",
        ],
      },
      {
        h: "Hukuki dayanaklar",
        li: [
          "Kişiselleştirilmiş reklam ve reklam kimliği (IDFA) kullanımı: açık rızanız (ATT izni ve Avrupa'da Google onay penceresi). Rızanızı istediğiniz zaman geri alabilirsiniz.",
          "Kişiselleştirilmemiş reklam, analitik, çökme raporları ve sıralamanın denetimi: Uygulamayı ücretsiz sunmak, iyileştirmek ve güvenli çalıştırmak yönündeki meşru menfaatimiz.",
          "Sıralama kaydı, satın alma doğrulama ve geri yükleme: talep ettiğiniz hizmetin sunulması, yani sizinle yaptığımız sözleşmenin ifası.",
        ],
      },
      {
        h: "Takip ve reklam tercihleriniz",
        li: [
          "Takip iznini istediğiniz zaman iOS Ayarlar › Gizlilik ve Güvenlik › Takip bölümünden değiştirebilirsiniz.",
          "Avrupa'daki kullanıcılar reklam onayını Uygulamanın Ayarlar ekranındaki Gizlilik Seçenekleri'nden güncelleyebilir.",
          "Bildirimleri Uygulamanın Ayarlar ekranından veya iOS Ayarlar › Bildirimler bölümünden kapatabilirsiniz.",
          "Reklamları Kaldır satın alımı oyun sırasında ve bölüm aralarında çıkan geçiş reklamlarını kapatır; ipucu için izlenen ödüllü reklamlar yalnızca siz isterseniz gösterilir.",
        ],
      },
      {
        h: "Verilerin saklanması ve güvenliği",
        p: [
          "Sıralama verileri, siz silinmesini talep edene veya sıralama hizmeti sona erene kadar saklanır. Analitik ve çökme verileri rastgele kimliklerle ilişkilendirilir ve ilgili hizmetin saklama sürelerine göre tutulur. Veriler şifreli bağlantılarla aktarılır, erişim kurallarla sınırlandırılır ve hizmet sağlayıcıların yurt dışındaki sunucularında işlenebilir.",
        ],
      },
      {
        h: "Çocuklar",
        p: [
          "Uygulama 13 yaş altındaki çocuklara yönelik değildir ve bu yaştaki çocuklardan bilerek kişisel veri toplamayız. Böyle bir verinin toplandığını fark edersek sileriz.",
        ],
      },
      {
        h: "Haklarınız ve veri silme",
        p: [
          `KVKK ve GDPR kapsamındaki erişim, düzeltme, silme ve itiraz haklarınızı kullanmak için ${mail} adresine yazabilirsiniz. Kimlikler doğrudan size bağlı olmadığından, kaydınızı bulmamıza yardımcı olacak bilgileri (ör. sıralamadaki takma adınız, ülkeniz ve sonucunuz veya satın alma tarihi) paylaşmanız gerekebilir.`,
          "Ayrıca bulunduğunuz ülkedeki veri koruma kurumuna şikâyette bulunma hakkınız vardır.",
        ],
      },
      {
        h: "Değişiklikler ve iletişim",
        p: [
          `Bu politikayı güncelleyebiliriz; güncel sürüm her zaman bu sayfada yer alır ve yürürlük tarihi yukarıda belirtilir. Sorularınız için: ${mail}`,
        ],
      },
    ],
  },
  en: {
    title: "Type to Boom Privacy Policy",
    intro: `Effective date: ${date.en}. This policy explains what data the Type to Boom mobile game ("the App"), developed by Ozapp Studio and listed on the App Store as "Type Boom", processes and why.`,
    sections: [
      {
        h: "Summary",
        li: [
          "No account is required; we never ask for your real name, email or phone number.",
          "Your game progress and settings are stored on your device.",
          "The world ranking is optional; if you save an endless mode result, the nickname and country you choose, your word count and your time are shown to other players.",
          "Your device's advertising identifier (IDFA) is used for ad personalization only if you allow App Tracking Transparency (ATT).",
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
          "Your level progress in each language, diamond balance, daily streak, blocked players, and your language, sound, haptics, neon mode and notification preferences are stored locally on your device and are deleted when you delete the App.",
          "Your ranking profile (nickname and country) and your best endless mode result are kept in your device's secure storage (the iOS Keychain). They are not synced to iCloud, but they may remain on your device after you delete and reinstall the App.",
        ],
      },
      {
        h: "World ranking (optional)",
        p: [
          "When you open the ranking screen or the profile setup window, the App may create an anonymous user ID for you through Firebase Authentication. When you save a new best result in endless mode, the following is written to Google Cloud Firestore: your anonymous ID, the nickname you choose, the country you choose, the number of words you found, your time, when it was saved and the platform (iOS). Your nickname, country, word count and time are publicly visible to other players.",
          "We recommend not using your real name or anything that identifies you as a nickname. Inappropriate nicknames are filtered, and we may hide or remove offensive ones from the ranking.",
          `You can ask us to delete your ranking entry at any time by emailing ${mail} with your nickname, country and result.`,
        ],
      },
      {
        h: "Player reports",
        p: [
          "If you report a player in the ranking, we store the following in Firestore for review: your anonymous ID and theirs, the player's nickname and result, the reason you selected and the time of the report. Reports are not shown to other players. Blocking a player only affects your own device and is not sent to us.",
        ],
      },
      {
        h: "Third-party services and the data they collect",
        li: [
          "Google Firebase Analytics: in-app usage events (e.g. screen views, level start/finish, hint, ad and store interactions), summary values such as game preferences, level reached and diamond range, the country selected in your ranking profile, device model, OS version, language, approximate location (country/city level from IP) and a randomly generated user identifier. Purpose: improving the game and its balance.",
          "Google Firebase Crashlytics: crash reports, error logs, device/version information and the same random user identifier. Purpose: finding and fixing bugs.",
          "Google Firebase Remote Config and Installations: an installation identifier used to update game settings remotely.",
          "Google Firebase Cloud Messaging: if you allow notifications, a device push token used to deliver them.",
          "Google Firebase Authentication and Cloud Firestore: the anonymous ID, ranking and report data described above.",
          "Google AdMob: device information, IP address and ad interactions to serve ads; with ATT permission, the advertising identifier (IDFA) for personalized ads. In the EEA, UK and Switzerland your ad consent is collected through Google's consent form (UMP).",
          "RevenueCat: anonymous user identifiers and purchase history (product, date, price) to validate and restore in-app purchases, plus Apple's AdServices attribution token and the Firebase app instance ID to understand whether the App was installed from an Apple Search Ads ad. Payments are processed by Apple.",
        ],
        p: [
          "These services process data under their own privacy policies: Google (policies.google.com/privacy), RevenueCat (revenuecat.com/privacy).",
          "Learn how Google uses information from apps that use its services at policies.google.com/technologies/partner-sites and manage ad personalization at adssettings.google.com.",
        ],
      },
      {
        h: "Ask a Friend",
        p: [
          "Ask a Friend opens the iOS share sheet with a screenshot of the game and a ready-made message. You decide what to share and with whom; we do not access your contacts and the shared content is not sent to us.",
        ],
      },
      {
        h: "Legal bases",
        li: [
          "Personalized ads and use of the advertising identifier (IDFA): your consent (ATT permission and, in Europe, Google's consent form). You can withdraw it at any time.",
          "Non-personalized ads, analytics, crash reporting and ranking moderation: our legitimate interest in offering the App for free, improving it and keeping it running safely.",
          "Ranking entries, purchase validation and restoring purchases: providing the service you request, i.e. performance of our contract with you.",
        ],
      },
      {
        h: "Tracking and ad choices",
        li: [
          "You can change tracking permission at any time in iOS Settings › Privacy & Security › Tracking.",
          "Users in Europe can update their ad consent from Privacy Options on the App's Settings screen.",
          "You can turn off notifications on the App's Settings screen or in iOS Settings › Notifications.",
          "The Remove Ads purchase turns off the full-screen ads shown during play and between levels; rewarded ads for hints are shown only if you choose to watch them.",
        ],
      },
      {
        h: "Retention and security",
        p: [
          "Ranking data is kept until you ask us to delete it or the ranking service ends. Analytics and crash data are linked to random identifiers and kept according to each provider's retention periods. Data is transferred over encrypted connections, access is restricted by security rules, and it may be processed on providers' servers outside your country.",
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
          `To exercise your rights of access, correction, deletion or objection under GDPR and similar laws, contact ${mail}. Because identifiers are not directly linked to you, you may need to share details that help us find your record (e.g. your ranking nickname, country and result, or a purchase date).`,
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

export const typeToBoomSupport: { tr: LegalDoc; en: LegalDoc } = {
  tr: {
    title: "Type to Boom Destek",
    intro: `Bir sorun mu yaşıyorsunuz ya da öneriniz mi var? Aşağıdaki sık sorulan sorulara göz atın veya bize ${mail} adresinden yazın. Genellikle 2 iş günü içinde yanıt veririz.`,
    sections: [
      {
        h: "Nasıl oynanır?",
        p: [
          "Her bölüm, kelimelerin kaç harfli olduğunu ve kaç kelime bulmanız gerektiğini gösterir. Klavyede yanan harflerle kelimeyi yazın; doğru kelime çatlar ve patlar. Tüm kelimeleri bulunca bölüm biter. Kelimeleri hızlı bulmak daha çok puan kazandırır.",
          "Tanıtımı yeniden görmek için Ayarlar › Nasıl Oynanır'a dokunun.",
        ],
      },
      {
        h: "Yazdığım kelime neden kabul edilmedi?",
        p: [
          "Yalnızca bölümün harfleri kullanılabilir ve kelime listelerinde çekimli biçimler ile özel isimler yer almaz. Eksik ya da hatalı olduğunu düşündüğünüz bir kelime varsa dili, bölüm numarasını ve kelimeyi bize yazın.",
        ],
      },
      {
        h: "Klavyede oyun dilinin harfleri yok",
        p: [
          "Oyun, iPhone'unuzun sistem klavyesini kullanır. Oynadığınız dilin klavyesini iOS Ayarlar › Genel › Klavye › Klavyeler bölümünden ekleyebilirsiniz. Klavye yüklü değilse ekrandaki yanan tuşlara dokunarak da yazabilirsiniz.",
        ],
      },
      {
        h: "Dili değiştirince ilerlemem kayboldu",
        p: [
          "Her dilin kendi bölümleri ve ilerlemesi vardır; hiçbir şey silinmez. Önceki dile döndüğünüzde kaldığınız bölümden devam edersiniz. Ayarlar'daki İlerlemeyi Sıfırla ise geçerli dilin ilerlemesini kalıcı olarak siler.",
        ],
      },
      {
        h: "İpucu ve elmaslar",
        p: [
          "Takıldığınızda ampul düğmesinden elmasla harf açabilir, ilk bölümlerden sonra günlük hakkınız kadar reklam izleyerek de ipucu alabilirsiniz. Elmaslar bölüm bitirerek kazanılır veya mağazadan satın alınır.",
        ],
      },
      {
        h: "Sonsuz mod ve dünya sıralaması",
        p: [
          "Sıralama ekranından bir takma ad ve ülke seçip sonsuz moda başlayın. Sonucunuz, koşuyu duraklatıp Kaydet ve Çık'ı seçtiğinizde ve önceki en iyinizi geçtiğinizde sıralamaya yazılır. Koşu sırasında Uygulamadan çıkarsanız sonuç kaydedilmez.",
          "Takma ad ve ülke bir kez seçilir. Gerçek adınızı kullanmamanızı öneririz. Uygunsuz bir ad veya hile görürseniz oyuncunun satırına dokunarak şikâyet edebilir ya da engelleyebilirsiniz.",
        ],
      },
      {
        h: "Sıralama kaydımı nasıl silerim?",
        p: [
          `${mail} adresine takma adınızı, ülkenizi ve sıralamadaki sonucunuzu (kelime sayısı ve süre) yazın; kaydınızı sunucularımızdan silelim.`,
        ],
      },
      {
        h: "Satın alımım görünmüyor",
        p: [
          "Reklamları Kaldır satın alımı Apple hesabınıza bağlıdır. Aynı Apple hesabıyla giriş yaptığınızdan emin olup mağazanın altındaki satın alımları geri yükleme seçeneğine dokunun. Elmas paketleri tüketilebilir ürünlerdir ve geri yüklenmez.",
          "Sorun sürerse satın alma tarihini ve Apple makbuzundaki sipariş numarasını bize gönderin.",
        ],
      },
      {
        h: "Reklamlar ve gizlilik",
        p: [
          "Reklamları Kaldır, oyun sırasında ve bölüm aralarında çıkan geçiş reklamlarını kapatır; ipucu için reklam izlemek her zaman sizin seçiminizdir. Takip iznini iOS Ayarlar › Gizlilik ve Güvenlik › Takip bölümünden değiştirebilirsiniz. Ayrıntılar Gizlilik Politikası'nda yer alır.",
        ],
      },
      {
        h: "İade",
        p: [
          "Uygulama içi satın alımları Apple işlediği için iade talepleri reportaproblem.apple.com üzerinden yapılır.",
        ],
      },
      {
        h: "Bize ulaşın",
        p: [`E-posta: ${mail}`, "Lütfen cihaz modelinizi, iOS sürümünüzü, oyun dilinizi ve sorunu kısaca belirtin."],
      },
    ],
  },
  en: {
    title: "Type to Boom Support",
    intro: `Having trouble or have a suggestion? Check the FAQ below or email us at ${mail}. We usually reply within 2 business days.`,
    sections: [
      {
        h: "How do I play?",
        p: [
          "Each level shows how long the words are and how many you need to find. Type a word using the lit letters on the keyboard; a correct word cracks and explodes. Find every word to clear the level. Finding words quickly scores more points.",
          "To see the tutorial again, tap Settings › How to Play.",
        ],
      },
      {
        h: "Why wasn't my word accepted?",
        p: [
          "Only the letters of the level can be used, and the word lists leave out inflected forms and proper names. If you think a word is missing or wrong, send us the language, the level number and the word.",
        ],
      },
      {
        h: "My keyboard doesn't have the letters of the game language",
        p: [
          "The game uses your iPhone's system keyboard. You can add the keyboard for your language in iOS Settings › General › Keyboard › Keyboards. If it isn't installed, you can also type by tapping the lit keys on screen.",
        ],
      },
      {
        h: "I changed the language and my progress is gone",
        p: [
          "Each language has its own levels and progress; nothing is deleted. Switch back and you continue where you left off. Reset Progress in Settings, however, permanently deletes the progress of the current language.",
        ],
      },
      {
        h: "Hints and diamonds",
        p: [
          "When you are stuck, tap the bulb button to reveal letters with diamonds or, after the first levels, by watching an ad up to a daily limit. You earn diamonds by clearing levels or buy them in the store.",
        ],
      },
      {
        h: "Endless mode and the world ranking",
        p: [
          "Choose a nickname and country on the ranking screen, then start endless mode. Your result is added to the ranking when you pause and choose Save & Exit, if it beats your previous best. Leaving the App during a run discards it.",
          "Your nickname and country are chosen once. We recommend not using your real name. If you see an inappropriate name or cheating, tap the player's row to report or block them.",
        ],
      },
      {
        h: "How do I delete my ranking entry?",
        p: [
          `Email ${mail} with your nickname, country and ranking result (word count and time), and we will delete your entry from our servers.`,
        ],
      },
      {
        h: "My purchase is missing",
        p: [
          "Remove Ads is tied to your Apple Account. Make sure you are signed in with the same Apple Account, then tap the restore purchases option at the bottom of the store. Diamond packs are consumable and cannot be restored.",
          "If the problem continues, send us the purchase date and the order ID from your Apple receipt.",
        ],
      },
      {
        h: "Ads and privacy",
        p: [
          "Remove Ads turns off the full-screen ads shown during play and between levels; watching an ad for a hint is always your choice. You can change tracking permission in iOS Settings › Privacy & Security › Tracking. See the Privacy Policy for details.",
        ],
      },
      {
        h: "Refunds",
        p: [
          "In-app purchases are processed by Apple, so refund requests are handled at reportaproblem.apple.com.",
        ],
      },
      {
        h: "Contact us",
        p: [`Email: ${mail}`, "Please include your device model, iOS version, game language and a short description of the issue."],
      },
    ],
  },
};
