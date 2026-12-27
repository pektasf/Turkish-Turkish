import { ArrowRight, Check, CircleDollarSign, BookOpen, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const offers = [
  {
    eyebrow: "Ücretsiz başlangıç",
    title: "Önce dene",
    status: "Şimdi kullanılabilir",
    description: "Seviyeni keşfet, örnek dersi aç ve Türkçe Akademi’deki yayımlanmış ücretsiz içeriklerle başla.",
    features: ["Seviye ön değerlendirmesi", "Örnek ders ve öğrenme notları", "A1 rotasında erişime açılmış dersler"],
    tone: "free",
  },
  {
    eyebrow: "Aylık üyelik",
    title: "Düzenli ilerle",
    status: "Üyelik hazırlanıyor",
    description: "Üyelik, tam öğrenme rotalarını topluluk ve konuşma pratiğiyle birleştirecek.",
    features: ["Yayımlanmış kurs rotalarına erişim", "Seviyeye uygun topluluk alanları", "Plan kapsamına göre konuşma kulüpleri"],
    tone: "membership",
  },
  {
    eyebrow: "Tek seferlik satın alma",
    title: "Hedefine uygun kurs",
    status: "Kurs kataloğu hazırlanıyor",
    description: "Üyelik dışında, belirli bir hedef veya konu için ayrı kurslar satın alınabilecek.",
    features: ["Günlük yaşam ve iş Türkçesi gibi temalar", "Kurs kapsamı ve süresi satın almadan önce açık", "Eğitmenli programlar için ayrı takvim ve koşullar"],
    tone: "course",
  },
] as const;

export default function Membership() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Ücretsiz dene · Üyelikle derinleş</p>
          <h1>Türkçeyi öğren.<br /><em>Birlikte kullan.</em></h1>
          <p className={styles.lead}>Önce seviyeni gör ve örnek dersi dene. Abonelik, kurs ve konuşma kulübü seçenekleri hazır oldukça burada kapsamı ve koşulları açıkça paylaşacağız.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Ücretsiz örnek derse başla <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/dersler">Kurs seçeneklerini incele</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="offers-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Nasıl katılabilirsin?</p><h2 id="offers-title">Öğrenme biçimini<br /><em>sen seç.</em></h2></div>
            <p>Ücretsiz deneme, abonelik ve tekil kurs birbirinden farklı ürünler olacak. Hazır olmayan hizmetler satın alınabilir gibi gösterilmiyor.</p>
          </div>
          <div className={styles.offerGrid}>
            {offers.map((offer) => (
              <article key={offer.tone} className={`${styles.offerCard} ${styles[offer.tone]}`}>
                <div className={styles.offerTop}><span>{offer.eyebrow}</span><span className={styles.status}><i />{offer.status}</span></div>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <ul>{offer.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
                {offer.tone === "free" ? (
                  <a className={styles.cardAction} href={SAMPLE_LESSON_ROUTE}>Ücretsiz dene <ArrowRight size={16} /></a>
                ) : (
                  <span className={styles.unavailable}><CircleDollarSign size={16} /> Satışa açılmadı</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valueSection}>
        <div className={styles.container}>
          <div className={styles.valueIntro}><p className={styles.eyebrow}>Üyelikte hedeflediğimiz değer</p><h2>Ders, pratik ve<br /><em>insanlarla iletişim.</em></h2><p>Premium üyelik yalnızca kilitli dersleri açmayacak. Öğrencinin öğrendiğini kullanabileceği güvenli topluluk ve düzenli konuşma pratiğini de bir araya getirecek.</p></div>
          <div className={styles.valueList}>
            <article><BookOpen size={20} /><div><b>Öğrenme rotası</b><p>Yayımlanmış seviyeler ve hedefe uygun kurslar.</p></div></article>
            <article><UsersRound size={20} /><div><b>Seviyene göre topluluk</b><p>Soru-cevap ve küçük öğrenme grupları; moderasyonla açılacak.</p></div></article>
            <article><CircleDollarSign size={20} /><div><b>Açık üyelik koşulları</b><p>Fiyat, yenileme, iptal ve kulüp kontenjanı satın almadan önce gösterilecek.</p></div></article>
          </div>
        </div>
      </section>
    </main>
  );
}
