import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CircleDollarSign,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const offers = [
  {
    eyebrow: "Ücretsiz · istediğin zaman",
    title: "İlk adım",
    status: "Ücretsiz içerik açık",
    description: "Önce seviye önerini gör, örnek dersi tamamla ve Türkçede ilk küçük başarını yaşa.",
    features: ["Seviye ön değerlendirmesi", "Örnek ders ve açık öğrenme notları", "A1 rotasından seçilmiş yayımlanmış dersler"],
    tone: "free",
    icon: BookOpen,
    payment: "Ücretsiz",
    cta: "Örnek derse başla",
    href: SAMPLE_LESSON_ROUTE,
  },
  {
    eyebrow: "Tek seferlik · seviye bazlı",
    title: "Seviye kursu",
    status: "Pilot hazırlığında",
    description: "A1, A2, B1, B2 veya C1 hedefleriyle hazırlanmış bir öğrenme rotasını satın alıp kendi hızında bitir.",
    features: ["Ünite ve hedefler satın almadan önce açık", "Ders, pratik ve tekrar materyalleri", "Her seviyede ayrı kurs kapsamı"],
    tone: "course",
    icon: GraduationCap,
    payment: "Kurs başına bir kez",
    cta: "Kurs planını incele",
    href: "/dersler",
  },
  {
    eyebrow: "Abonelik · düzenli ilerleme",
    title: "Akademi üyeliği",
    status: "Paket kapsamı tasarlanıyor",
    description: "Yayımlanmış öğrenme rotalarını, ilerleme ve tekrar araçlarını, seviyene uygun topluluğu bir arada kullan.",
    features: ["Yayımlanmış kurslara üyelik erişimi", "Kişisel ilerleme ve tekrar planı", "Pilotla doğrulanacak sınırlı kulüp hakkı"],
    tone: "membership",
    icon: UsersRound,
    payment: "Aylık veya dönemlik",
    cta: "Üyelik modelini gör",
    href: "/topluluk",
  },
  {
    eyebrow: "Canlı küçük grup · oturum başına",
    title: "Konuşma kulübü",
    status: "Takvim açılmadı",
    description: "Belirli bir konu etrafında, benzer seviyedeki küçük bir grupla Türkçe konuşma pratiği yap.",
    features: ["Seviye, konu ve süre önceden belli", "Host ve kontenjan bilgisi açık", "Tek oturum veya sınırlı üyelik kredisi"],
    tone: "club",
    icon: MessageCircle,
    payment: "Oturum başına / sınırlı hak",
    cta: "Kulüp yaklaşımını gör",
    href: "/topluluk",
  },
  {
    eyebrow: "Bire bir · öğretmenle",
    title: "Özel ders paketi",
    status: "Rezervasyon açılmadı",
    description: "Hedefine göre öğretmenle çalış; tanışma görüşmesinden sonra tek ders veya ders paketi seç.",
    features: ["Kişisel hedef ve öğrenme planı", "Öğretmen geri bildirimi", "Takvim, iptal ve ders kapsamı açık"],
    tone: "teacher",
    icon: UserRound,
    payment: "Tek ders / 4 veya 8 ders paketi",
    cta: "Öğretmen desteğini incele",
    href: "/#apply",
  },
] as const;

export default function Membership() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Ücretsiz başla · ihtiyacına göre devam et</p>
          <h1>Türkçeyi öğren.<br /><em>Hayatında kullan.</em></h1>
          <p className={styles.lead}>İlk dersi ücretsiz dene. Sonra kendi hızında kurs, düzenli üyelik, küçük konuşma grubu veya öğretmen desteği arasından sana uyan yolu seç.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Ücretsiz örnek derse başla <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/seviye-testi">Önce seviyemi keşfet</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="offers-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Beş farklı öğrenme yolu</p><h2 id="offers-title">Öğrenme biçimini<br /><em>kendin seç.</em></h2></div>
            <p>Ücretsiz başlangıç, seviye kursu, üyelik, konuşma kulübü ve özel ders farklı ihtiyaçlara cevap verir. Hiçbir ücretli hizmet satın almaya hazır olmadığı halde açıkmış gibi gösterilmiyor.</p>
          </div>
          <div className={styles.offerGrid}>
            {offers.map((offer) => {
              const Icon = offer.icon;
              return (
                <article key={offer.title} className={`${styles.offerCard} ${styles[offer.tone]}`}>
                  <div className={styles.offerTop}><span>{offer.eyebrow}</span><span className={styles.status}><i aria-hidden="true" />{offer.status}</span></div>
                  <span className={styles.offerIcon}><Icon size={20} aria-hidden="true" /></span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                  <ul>{offer.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
                  <p className={styles.paymentModel}><CircleDollarSign size={15} aria-hidden="true" /><span><b>Ödeme biçimi</b>{offer.payment}</span></p>
                  {offer.tone === "free"
                    ? <a className={styles.cardAction} href={offer.href}>{offer.cta} <ArrowRight size={16} /></a>
                    : <a className={styles.sectionLink} href={offer.href}>{offer.cta} <ArrowRight size={16} /></a>}
                </article>
              );
            })}
          </div>
          <p className={styles.priceNote}><ShieldCheck size={17} aria-hidden="true" /> Fiyat, yenileme, iade, erişim süresi ve ders iptal koşulları satın alma açılmadan önce bu sayfada açıkça belirtilecek.</p>
        </div>
      </section>

      <section className={styles.valueSection} aria-labelledby="value-title">
        <div className={styles.container}>
          <div className={styles.valueIntro}><p className={styles.eyebrow}>Üyeliğin hedeflediği değer</p><h2 id="value-title">Dersin ötesinde<br /><em>ilerleme ve pratik.</em></h2><p>Abonelik; yayımlanmış içerik, düzenli tekrar ve moderasyonlu topluluk deneyimi sağladığında anlamlıdır. Canlı oturumlar öğretmen kapasitesine göre sınırlı hakla sunulacak.</p></div>
          <div className={styles.valueList}>
            <article><BookOpen size={20} aria-hidden="true" /><div><b>Yayımlanmış öğrenme rotası</b><p>Her kurs, hedeflerini, süre ve içerik kapsamını satın alma öncesi açıklar.</p></div></article>
            <article><CalendarDays size={20} aria-hidden="true" /><div><b>Planlı konuşma pratiği</b><p>Seviye, tarih, saat dilimi, kontenjan ve iptal koşulu görünür olur.</p></div></article>
            <article><UsersRound size={20} aria-hidden="true" /><div><b>Öğrenenlerle topluluk</b><p>Davetli pilot, seviye grupları ve raporlama/moderasyon araçlarıyla başlar.</p></div></article>
          </div>
        </div>
      </section>
    </main>
  );
}
