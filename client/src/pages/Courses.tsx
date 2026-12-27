import { ArrowRight, BookOpen, Check, MessageCircle, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const courses = [
  {
    title: "Türkçeye başlangıç",
    label: "A1 · Ücretsiz başlangıç",
    status: "Şimdi erişilebilir",
    description: "Örnek dersi dene ve A1 rotasında yayımlanmış içeriklerle temel ifadeleri günlük bağlamda kullan.",
    outcomes: ["Temel selamlaşma ve tanışma", "Günlük yaşamdan örnekler", "Kendi hızında kısa pratikler"],
    tone: "free",
    href: SAMPLE_LESSON_ROUTE,
    cta: "Ücretsiz derse başla",
  },
  {
    title: "Günlük yaşam ve konuşma",
    label: "A1–B1 · Tekil kurs",
    status: "Katalog hazırlanıyor",
    description: "Alışveriş, ulaşım, komşuluk ve gündelik sohbetlerde işine yarayacak Türkçe için hazırlanıyor.",
    outcomes: ["Konu ve seviye bazlı dersler", "Gerçek hayat görevleri", "Kapsam ve süre satın almadan önce açıklanacak"],
    tone: "course",
    href: "/uyelik",
    cta: "Ürün modelini gör",
  },
  {
    title: "İş ve profesyonel Türkçe",
    label: "B1–C1 · Tekil kurs",
    status: "Program tasarımında",
    description: "Toplantı, yazışma ve profesyonel iletişim hedeflerine yönelik ayrı kurslar planlanıyor.",
    outcomes: ["Hedefe göre yapılandırılmış içerik", "Uygun olduğunda eğitmen desteği", "Fiyat ve kayıt henüz açılmadı"],
    tone: "course",
    href: "/#apply",
    cta: "Eğitmenle çalışma hakkında sor",
  },
] as const;

export default function Courses() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Türkçe kursları</p>
          <h1>Hedefini seç.<br /><em>Türkçeyi kullan.</em></h1>
          <p className={styles.lead}>Ücretsiz A1 başlangıcını hemen dene. Daha sonra hedefin için tekil kursları veya topluluk ve pratik içeren üyelik modelini seçebilirsin.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Ücretsiz örnek derse başla <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/uyelik">Üyelik seçeneklerini gör</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="course-catalog-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Kurs kataloğu</p><h2 id="course-catalog-title">Öğrenme yolunu<br /><em>hedefine göre seç.</em></h2></div>
            <p>Yalnızca yayımlanmış içerik ücretsiz olarak açılıyor. Hazırlanan kurslar satışa ve kayda hazırmış gibi gösterilmiyor.</p>
          </div>
          <div className={styles.offerGrid}>
            {courses.map((course) => (
              <article key={course.title} className={`${styles.offerCard} ${styles[course.tone]}`}>
                <div className={styles.offerTop}><span>{course.label}</span><span className={styles.status}><i />{course.status}</span></div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <ul>{course.outcomes.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
                {course.tone === "free"
                  ? <a className={styles.cardAction} href={course.href}>{course.cta} <ArrowRight size={16} /></a>
                  : <a className={styles.sectionLink} href={course.href}>{course.cta} <ArrowRight size={15} /></a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valueSection}>
        <div className={styles.container}>
          <div className={styles.valueIntro}>
            <p className={styles.eyebrow}>Kurs ve üyelik farkı</p>
            <h2>İhtiyacına göre<br /><em>esnek seçim.</em></h2>
            <p>Tekil kurs belirli bir hedefe odaklanır. Premium üyelik ise içerik erişimini topluluk ve düzenli konuşma pratiğiyle birlikte sunacak şekilde tasarlanıyor.</p>
          </div>
          <div className={styles.valueList}>
            <article><BookOpen size={20} /><div><b>Tekil kurslar</b><p>Bir konu veya hedef için ayrı satın alma; katalog ve ödeme henüz hazırlıkta.</p></div></article>
            <article><UsersRound size={20} /><div><b>Premium üyelik</b><p>Yayımlanan öğrenme rotalarıyla topluluk ve kulüp erişimi; paket koşulları netleşince açılacak.</p></div></article>
            <article><MessageCircle size={20} /><div><b>Eğitmenle çalışma</b><p>İhtiyacını konuşmak için ana sayfadaki başvuru formunu kullanabilirsin; başvuru rezervasyon veya ödeme değildir.</p></div></article>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Birlikte öğren</p><h2>Dersin dışına<br /><em>çıkan pratik.</em></h2></div>
            <p>Üyelik ve konuşma kulüpleri hazır oldukça kapsam, takvim ve katılım koşullarını ayrı ayrı görebileceksin.</p>
          </div>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/uyelik">Üyelik modelini incele <ArrowRight size={16} /></a>
            <a className={styles.sectionLink} href="/topluluk">Topluluk önizlemesini gör</a>
          </div>
        </div>
      </section>
    </main>
  );
}
