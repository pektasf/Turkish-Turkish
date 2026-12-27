import { ArrowRight, CalendarDays, MessageCircle, ShieldCheck, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const spaces = [
  { icon: UsersRound, title: "Seviye grupları", body: "A1’den başlayarak benzer düzeydeki öğrenciler soru sorup öğrendiklerini paylaşabilecek.", state: "Pilot hazırlığında" },
  { icon: MessageCircle, title: "Soru-cevap", body: "Kelime, ek ve günlük ifadeler bağlamıyla konuşulacak; içerikler topluluk kurallarıyla korunacak.", state: "Pilot hazırlığında" },
  { icon: CalendarDays, title: "Konuşma kulüpleri", body: "Küçük gruplar, belirli konu ve süreyle pratik yapacak. Takvim ve kontenjan henüz açılmadı.", state: "Takvim açılmadı" },
];

export default function CommunityPreview() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Türkçeyi birlikte kullan</p>
          <h1>Öğren, paylaş,<br /><em>konuşmaya katıl.</em></h1>
          <p className={styles.lead}>Türkçe Akademi topluluğu ve konuşma kulüpleri hazırlanıyor. İlk sürüm, seviyeye göre küçük gruplar ve moderasyonlu pratik üzerine kurulacak.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Ücretsiz örnek derse başla <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/uyelik">Üyelik modelini gör</a>
          </div>
        </div>
      </header>
      <section className={styles.section} aria-labelledby="community-spaces-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Planlanan topluluk alanları</p><h2 id="community-spaces-title">Gerçek pratik,<br /><em>güvenli ortam.</em></h2></div>
            <p>Bu sayfa topluluğun nasıl çalışacağını anlatan önizlemedir. Henüz herkese açık sosyal akış, canlı kulüp takvimi veya kayıt işlemi sunmuyor.</p>
          </div>
          <div className={styles.offerGrid}>
            {spaces.map(({ icon: Icon, title, body, state }) => (
              <article key={title} className={styles.offerCard}>
                <div className={styles.communityIcon}><Icon size={20} /></div>
                <div className={styles.offerTop}><span>{state}</span><span className={styles.status}><i />Yakında</span></div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.valueSection}>
        <div className={styles.container}>
          <div className={styles.valueIntro}><p className={styles.eyebrow}>Güven ve moderasyon</p><h2>Topluluk, güven<br /><em>hazır olunca açılır.</em></h2><p>Gönderi ve yorumlar açılmadan önce raporlama, engelleme, moderasyon kuyruğu, yetki sınırları ve işlem kayıtları hazır olmalı.</p></div>
          <div className={styles.valueList}>
            <article><ShieldCheck size={20} /><div><b>Raporla ve engelle</b><p>Öğrenci istenmeyen içerik veya davranışı kolayca bildirebilir.</p></div></article>
            <article><UsersRound size={20} /><div><b>Seviyeye göre alan</b><p>Öğrenme grupları ve öğretmen/host rolleri ayrı yetkilerle çalışır.</p></div></article>
            <article><CalendarDays size={20} /><div><b>Kontrollü kulüp kapasitesi</b><p>Etkinlik ve kontenjan bilgisi ancak gerçek takvim hazır olduğunda gösterilir.</p></div></article>
          </div>
        </div>
      </section>
    </main>
  );
}
