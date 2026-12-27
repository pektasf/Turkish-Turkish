import { ArrowRight, CalendarDays, Clock3, MessageCircle, ShieldCheck, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const spaces = [
  { icon: UsersRound, title: "Seviye çevreleri", body: "Aynı seviyedeki öğrenciler soru sorar, kısa görevleri paylaşır ve birbirine nazikçe yardımcı olur.", state: "Davetli pilot", detail: "A1–C1 seviyeye göre" },
  { icon: MessageCircle, title: "Soru-cevap", body: "Kelime, ek veya günlük ifadeyi örnek cümle ve bağlamıyla sor; öğretmen yanıtı gerektiğinde ayrıca belirtilir.", state: "Moderasyon planında", detail: "Metin tabanlı" },
  { icon: CalendarDays, title: "Konuşma kulüpleri", body: "Bir tema etrafında küçük grupla buluş. Her etkinlikte seviye, süre, host, kontenjan ve koşullar önceden görünür.", state: "Takvim açılmadı", detail: "Oturum başına / üyelik hakkı" },
];

const clubSteps = [
  { n: "01", title: "Seviyeni seç", body: "A1/A2 veya B1+ gibi uygun konuşma grubunu bul." },
  { n: "02", title: "Konuyu önceden gör", body: "Kısa kelime seti ve konuşma görevleriyle hazırlan." },
  { n: "03", title: "Küçük gruba katıl", body: "Host eşliğinde herkesin konuşacağı kısa görevler yap." },
  { n: "04", title: "Bir sonraki adımı al", body: "Ders notu ve tekrar önerisiyle öğrendiklerini pekiştir." },
];

export default function CommunityPreview() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Türkçeyi birlikte kullan</p>
          <h1>Yalnızca öğrenme.<br /><em>Birlikte konuşma.</em></h1>
          <p className={styles.lead}>Topluluk, seviyene uygun insanlarla güvenli pratik yapman için tasarlanıyor. Konuşma kulüpleri küçük grup, belirli konu ve açık katılım koşullarıyla başlayacak.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Ücretsiz örnek derse başla <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/uyelik">Üyelik ve kulüp modelini gör</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="community-spaces-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Topluluk nasıl değer sağlar?</p><h2 id="community-spaces-title">Güvenli ortamda<br /><em>gerçek pratik.</em></h2></div>
            <p>Herkese açık sosyal akış yerine önce davetli, seviyeye göre küçük gruplar. Üye olmak ve kulübe katılmak aynı şey değil; her alanın erişim ve ücret koşulu ayrıca görünür olacak.</p>
          </div>
          <div className={styles.offerGrid}>
            {spaces.map(({ icon: Icon, title, body, state, detail }) => (
              <article key={title} className={styles.offerCard}>
                <span className={styles.communityIcon}><Icon size={20} aria-hidden="true" /></span>
                <div className={styles.offerTop}><span>{detail}</span><span className={styles.status}><i aria-hidden="true" />{state}</span></div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valueSection} aria-labelledby="club-flow-title">
        <div className={styles.container}>
          <div className={styles.valueIntro}><p className={styles.eyebrow}>Konuşma kulübü formatı</p><h2 id="club-flow-title">Katılım kolay,<br /><em>koşullar net.</em></h2><p>Bu, planlanan ürün formatıdır; takvim, satın alma veya rezervasyon henüz çalışmıyor. Canlı hizmet, öğretmen ve moderasyon kapasitesi hazır olduğunda açılacak.</p></div>
          <div className={styles.clubStepList}>
            {clubSteps.map((step) => <article key={step.n}><span aria-hidden="true">{step.n}</span><div><b>{step.title}</b><p>{step.body}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="community-safety-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Topluluk güvenliği</p><h2 id="community-safety-title">İnsanlar pratik ederken<br /><em>güvende olmalı.</em></h2></div>
            <p>Bir sosyal özellik açılmadan önce rapor, engelleme, moderasyon kuyruğu, karar kaydı ve erişim sınırları çalışan akış olarak tamamlanacak.</p>
          </div>
          <div className={styles.valueList}>
            <article><ShieldCheck size={20} aria-hidden="true" /><div><b>İçerik ve davranışı bildir</b><p>Rapor nedenleri, takip durumu ve moderatör kararı belirli bir süreçle yönetilir.</p></div></article>
            <article><UsersRound size={20} aria-hidden="true" /><div><b>Yalnızca grubun görebildiği alan</b><p>Davet ve etkin üyelik sunucu tarafında doğrulanır; bağlantıyı bilmek erişim hakkı vermez.</p></div></article>
            <article><Clock3 size={20} aria-hidden="true" /><div><b>Kontenjan ve iptal şeffaflığı</b><p>Ücret ve rezervasyon açıldığında saat dilimi, doluluk, katılım ve iptal şartı gösterilir.</p></div></article>
          </div>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/uyelik">Öğrenme seçeneklerini karşılaştır <ArrowRight size={16} /></a>
            <a className={styles.sectionLink} href="/dersler">Seviye kurslarını incele</a>
          </div>
        </div>
      </section>
    </main>
  );
}
