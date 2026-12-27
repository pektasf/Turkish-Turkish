import { ArrowRight, BookOpen, Check, GraduationCap, MessageCircle, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const levels = [
  {
    level: "A1", title: "İlk iletişim", label: "Ücretsiz başlangıç", status: "Şimdi erişilebilir",
    description: "Kendini tanıt, temel sorular sor ve gündelik ihtiyaçlarını basit cümlelerle anlat.",
    outcomes: ["Selamlaş ve tanış", "Kafe ve günlük ihtiyaçlarda iletişim kur", "Kısa, temel cümleler oluştur"],
    tone: "free", href: SAMPLE_LESSON_ROUTE, cta: "Ücretsiz derse başla",
  },
  {
    level: "A2", title: "Günlük hayatta iletişim", label: "Tekil seviye kursu", status: "Katalog hazırlanıyor",
    description: "Alışveriş, ulaşım, komşuluk ve alışılmış günlük konularda konuşma pratiği yap.",
    outcomes: ["Rutin durumlarda bilgi alışverişi yap", "Yakın geçmiş ve planlarını anlat", "Kısa metinlerin ana fikrini anla"],
    tone: "course", href: "/mufredat", cta: "A2 hedeflerini incele",
  },
  {
    level: "B1", title: "Daha uzun sohbetler", label: "Tekil seviye kursu", status: "İçerik hazırlanıyor",
    description: "Deneyimlerini ve görüşlerini daha ayrıntılı paylaş; tanıdık konularda fikrini gerekçelendir.",
    outcomes: ["Bir deneyimi sırayla anlat", "Görüşünü nedenleriyle açıkla", "Tanıdık konulardaki ana fikri takip et"],
    tone: "course", href: "/mufredat", cta: "B1 hedeflerini incele",
  },
  {
    level: "B2", title: "Akıcı ve esnek anlatım", label: "Tekil seviye kursu", status: "İçerik hazırlanıyor",
    description: "Daha karmaşık metin ve sohbetleri takip et; karşıtlık, koşul ve nüansları kullan.",
    outcomes: ["Daha uzun tartışmalara katıl", "Soyut ve somut konuları açıklıkla anlat", "Farklı görüşleri karşılaştır"],
    tone: "course", href: "/mufredat", cta: "B2 hedeflerini incele",
  },
  {
    level: "C1", title: "İleri ve profesyonel Türkçe", label: "Tekil seviye kursu", status: "İçerik hazırlanıyor",
    description: "Akademik, profesyonel ve kültürel bağlamlarda dili amacına ve dinleyiciye göre kullan.",
    outcomes: ["Uzun ve yoğun metinleri yorumla", "Düşünceni tutarlı ve ayrıntılı ifade et", "Üslubu bağlama göre uyarla"],
    tone: "course", href: "/mufredat", cta: "C1 hedeflerini incele",
  },
] as const;

export default function Courses() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>A1’den C1’e Türkçe öğrenme rotası</p>
          <h1>Hedefini seç.<br /><em>Türkçeyi kullan.</em></h1>
          <p className={styles.lead}>Ücretsiz A1 örnek dersiyle başla. Her seviyenin hedefi ve kurs kapsamı açıkça tanımlansın; yalnız kalite kontrolünden geçen içerik satışa açılsın.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Ücretsiz örnek derse başla <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/seviye-testi">Önce seviyemi keşfet</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="course-catalog-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Seviyeni seç</p><h2 id="course-catalog-title">Her seviye bir<br /><em>gerçek hayat hedefi.</em></h2></div>
            <p>Seviye adları tek başına vaat değil. Aşağıdaki “yapabilirim” hedefleri çalışma yönünü anlatır. A1’de seçilmiş dersler açık; ücretli kurslar içerik kalite kapısı tamamlanınca satışa çıkacak.</p>
          </div>
          <div className={styles.levelCatalog}>
            {levels.map((course) => (
              <article key={course.level} className={`${styles.levelCourseCard} ${styles[course.tone]}`}>
                <div className={styles.levelCourseHeader}><span className={styles.levelCourseBadge}>{course.level}</span><span className={styles.status}><i aria-hidden="true" />{course.status}</span></div>
                <p className={styles.courseLabel}>{course.label}</p>
                <h3>{course.title}</h3>
                <p className={styles.levelCourseDescription}>{course.description}</p>
                <ul>{course.outcomes.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
                {course.level === "A1"
                  ? <a className={styles.cardAction} href={course.href}>{course.cta} <ArrowRight size={16} /></a>
                  : <a className={styles.sectionLink} href={course.href}>{course.cta} <ArrowRight size={15} /></a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valueSection} aria-labelledby="course-model-title">
        <div className={styles.container}>
          <div className={styles.valueIntro}>
            <p className={styles.eyebrow}>Kurs satın alma ve üyelik</p>
            <h2 id="course-model-title">İçerik, pratik ve<br /><em>insan desteği.</em></h2>
            <p>Öğrenci yalnızca bir seviye kursu satın alabilir; düzenli üyelik, topluluk ve kulüp pratiğini bir araya getirebilir; ya da öğretmenle bire bir çalışabilir.</p>
          </div>
          <div className={styles.valueList}>
            <article><GraduationCap size={20} aria-hidden="true" /><div><b>Tekil seviye kursu</b><p>Bir seviyenin hedef ve materyallerine tek seferlik erişim. A2–C1 kursları satışa hazır değil.</p></div></article>
            <article><UsersRound size={20} aria-hidden="true" /><div><b>Akademi üyeliği</b><p>Yayımlanmış kurslar, tekrar/ilerleme araçları ve kapsamı açık topluluk/kulüp hakları.</p></div></article>
            <article><MessageCircle size={20} aria-hidden="true" /><div><b>Konuşma kulübü ve özel ders</b><p>Oturum başına küçük grup veya öğretmenle bire bir paket; takvim ve iptal şartlarıyla.</p></div></article>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Küçük adımlarla öğren</p><h2>Öğrendiğini<br /><em>hayatta kullan.</em></h2></div>
            <p>Derslerin hedefi yalnızca dil bilgisi konusunu bitirmek değil; günlük bir işi Türkçe yapmaya hazırlanmak, sonra öğrendiğini başka biriyle kullanabilmek.</p>
          </div>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/uyelik">Üyelik seçeneklerini gör <ArrowRight size={16} /></a>
            <a className={styles.sectionLink} href="/topluluk">Konuşma kulüplerini keşfet</a>
          </div>
        </div>
      </section>
    </main>
  );
}
