export type Level = "A1" | "A2" | "B1" | "B2";
export type Skill = "language" | "reading" | "listening";
export type Phase = "scan" | "verification";

export type ChoiceItem = {
  id: string;
  level: Level;
  skill: Skill;
  phase: Phase;
  prompt: string;
  options: readonly [string, string, string, string];
  answer: number;
  passage?: string;
  audioUrl?: string;
  audioDurationSeconds?: number;
  audioSource?: string;
  explanation: string;
};

export type ProductionTask = {
  id: string;
  skill: "writing" | "speaking";
  title: string;
  prompt: string;
  minutes: number;
  maxChars?: number;
};

type ChoiceSeed = Pick<ChoiceItem, "prompt" | "options" | "answer" | "explanation"> &
  Partial<Pick<ChoiceItem, "passage" | "audioUrl" | "audioDurationSeconds" | "audioSource">>;

type ListeningSource = {
  audioUrl: string;
  durationSeconds: number;
  source: string;
};

export const LEVELS: readonly Level[] = ["A1", "A2", "B1", "B2"];
export const SKILLS: readonly Skill[] = ["language", "reading", "listening"];
export const PHASE_MINUTES = { practice: 3, scan: 24, verification: 15, writing: 20, speaking: 8 } as const;
export const TOTAL_MINUTES = 70;

// These recordings already belong to the project’s listening practice bank.
// Each new item below is written to match that recording, not to replace it with text.
export const LISTENING_SOURCES: Record<Level, ListeningSource> = {
  A1: {
    audioUrl: "/audio/listening-market-a1.wav",
    durationSeconds: 25.56,
    source: "Existing A1 listening practice recording: listening-market-a1.wav",
  },
  A2: {
    audioUrl: "/audio/listening-bus-a2.wav",
    durationSeconds: 15.04,
    source: "Existing A2 listening practice recording: listening-bus-a2.wav",
  },
  B1: {
    audioUrl: "/audio/listening-library-b1.wav",
    durationSeconds: 23.68,
    source: "Existing B1 listening practice recording: listening-library-b1.wav",
  },
  B2: {
    audioUrl: "/audio/listening-city-b2.wav",
    durationSeconds: 36.48,
    source: "Existing B2 listening practice recording: listening-city-b2.wav",
  },
};

const content: Record<Level, Record<Skill, ChoiceSeed[]>> = {
  A1: {
    language: [
      { prompt: "Ben her sabah kahvaltı ___ .", options: ["yapıyorum", "yapıyorsun", "yapıyor", "yapıyoruz"], answer: 0, explanation: "‘Ben’ öznesiyle birinci tekil kişi eki kullanılır." },
      { prompt: "Masada bir kitap ve iki kalem ___ .", options: ["var", "yokum", "varım", "vardın"], answer: 0, explanation: "Bir şeyin bulunduğunu söylemek için ‘var’ kullanılır." },
      { prompt: "Saat üçte ___ gidiyorum.", options: ["okul", "okula", "okuldan", "okulun"], answer: 1, explanation: "Yönelme eki -a/-e gidilen yeri belirtir." },
    ],
    reading: [
      { passage: "Mert bugün evde. Hava yağmurlu olduğu için parka gitmiyor. Bir kitap okuyor.", prompt: "Mert neden parka gitmiyor?", options: ["Hava yağmurlu olduğu için", "Kitabı olmadığı için", "İşi olduğu için", "Park kapalı olduğu için"], answer: 0, explanation: "Metin yağmuru neden olarak veriyor." },
      { passage: "Derya saat sekizde işe başlıyor. Evinden yedi buçukta çıkıyor.", prompt: "Derya evinden saat kaçta çıkıyor?", options: ["Yedide", "Yedi buçukta", "Sekizde", "Sekiz buçukta"], answer: 1, explanation: "Metinde çıkış saati yedi buçuk olarak belirtilmiştir." },
      { passage: "Kafemiz pazar günü kapalıdır. Pazartesi-cumartesi 09.00–18.00 arasında açığız.", prompt: "Kafe hangi gün kapalıdır?", options: ["Salı", "Cumartesi", "Pazar", "Pazartesi"], answer: 2, explanation: "Duyuruda pazar günü kapalı olduğu yazıyor." },
    ],
    listening: [
      { prompt: "Lina pazara ne zaman gidiyor?", options: ["Her cumartesi sabahı", "Her pazar akşamı", "Her cuma öğleden sonra", "Her gün öğle vakti"], answer: 0, explanation: "Konuşmacı cumartesi sabahı pazara gittiğini söylüyor." },
      { prompt: "Lina pazardan neler alıyor?", options: ["Domates, elma ve peynir", "Ekmek ve süt", "Yalnızca meyve", "Balık ve sebze"], answer: 0, explanation: "Alışveriş listesinde domates, elma ve peynir var." },
      { prompt: "Lina pazara ne sıklıkla gidiyor?", options: ["Her cumartesi", "Ayda bir", "Her akşam", "Hafta içi her gün"], answer: 0, explanation: "‘Her cumartesi sabahı’ ifadesi düzenli sıklığı belirtiyor." },
    ],
  },
  A2: {
    language: [
      { prompt: "Dün arkadaşlarımla sinemaya ___ .", options: ["gittim", "gidiyorum", "gideceğim", "gitmişim"], answer: 0, explanation: "‘Dün’ tamamlanmış geçmiş zamanı gerektirir." },
      { prompt: "Bu çanta benim; şu mavi çanta ise ___ .", options: ["senin", "sana", "sende", "seni"], answer: 0, explanation: "İyelik bildiren zamir ‘senin’dir." },
      { prompt: "Yağmur yağıyor, ___ şemsiyemi aldım.", options: ["bu yüzden", "amaçla", "rağmen", "oysa ki"], answer: 0, explanation: "Yağmur, şemsiye alma eyleminin nedenidir." },
    ],
    reading: [
      { passage: "Selin hafta sonu İznik’e gitti. Göl kenarında yürüdü ve küçük bir müzeyi gezdi. Akşam otobüsle eve döndü.", prompt: "Selin akşam nasıl eve döndü?", options: ["Trenle", "Otobüsle", "Bisikletle", "Yürüyerek"], answer: 1, explanation: "Akşam otobüsle döndüğü açıkça yazıyor." },
      { passage: "Yeni spor salonunda üyeler hafta içi 07.00’de, hafta sonu 09.00’da gelebilir. Pazar günü merkez 14.00’te kapanır.", prompt: "Pazar günü salon saat kaçta kapanır?", options: ["09.00", "12.00", "14.00", "18.00"], answer: 2, explanation: "Duyuruda pazar kapanışı 14.00 olarak belirtilmiş." },
      { passage: "Emre yemek yapmayı seviyor. İşten geç geldiği günlerde önceden hazırladığı çorbayı ısıtıyor.", prompt: "Emre geç geldiğinde ne yapıyor?", options: ["Dışarıda yemek yiyor", "Çorbayı ısıtıyor", "Kahvaltı hazırlıyor", "Yemek sipariş ediyor"], answer: 1, explanation: "Önceden hazırladığı çorbayı ısıtıyor." },
    ],
    listening: [
      { prompt: "Konuşmacı şehir merkezine ne zaman gidecek?", options: ["Bu akşam", "Yarın sabah", "Yarın akşam", "Gelecek hafta"], answer: 1, explanation: "Şehir merkezine giden otobüse yarın sabah binecek." },
      { prompt: "Konuşmacı bankadan sonra nereye uğrayacak?", options: ["Parka", "Kafeye", "Kitabevine", "Otogara"], answer: 2, explanation: "Bankadan sonra kitabevine uğrayacağını belirtiyor." },
      { prompt: "Konuşmacı şehir merkezine hangi araçla gidecek?", options: ["Otobüsle", "Trenle", "Bisikletle", "Taksiyle"], answer: 0, explanation: "Konuşmacı şehir merkezine giden otobüse binecek." },
    ],
  },
  B1: {
    language: [
      { prompt: "Eğer erken ___ , sergiyi birlikte gezebiliriz.", options: ["gelirsen", "geldiğin", "gelmiştin", "gelecektin"], answer: 0, explanation: "Koşul cümlesinde ‘gelirsen’ uygun çekimdir." },
      { prompt: "Raporu bitirdikten ___ yöneticime gönderdim.", options: ["önce", "sonra", "kadar", "beri"], answer: 1, explanation: "Bir işin tamamlanmasını izleyen eylem ‘sonra’ ile bağlanır." },
      { prompt: "Toplantıya katılamadım; ___ notları arkadaşım gönderdi.", options: ["buna rağmen", "bu nedenle", "örneğin", "oysa"], answer: 1, explanation: "İkinci bölüm ilk durumun sonucunu açıklıyor." },
    ],
    reading: [
      { passage: "Belediye, mahalle kütüphanesini yenilerken çalışma masalarını artırdı. Ancak ziyaretçilerden gelen geri bildirim üzerine sessiz alanı ayrı bir kata taşıdı.", prompt: "Sessiz alan neden başka kata taşındı?", options: ["Masa sayısını azaltmak için", "Ziyaretçi geri bildirimleri üzerine", "Bina küçüldüğü için", "Personel talebiyle"], answer: 1, explanation: "Metin değişikliği ziyaretçi geri bildirimine bağlıyor." },
      { passage: "Araştırma ekibi, bisiklet yolunun açılmasından sonra çevredeki kısa mesafeli araç yolculuklarının azaldığını gözlemledi. Çalışma, değişimin tek nedeninin bu olduğunu kanıtlamıyor.", prompt: "Metnin özellikle vurguladığı sınırlılık nedir?", options: ["Bisiklet yolu hiç kullanılmadı.", "Azalmanın tek nedeninin yol olduğu kanıtlanmadı.", "Araç yolculukları arttı.", "Araştırma kışın yapıldı."], answer: 1, explanation: "Son cümle nedenselliğin kanıtlanmadığını belirtiyor." },
      { passage: "Nehir, yoğun günlerinde işleri ertelemek yerine önce teslim tarihi yakın olanları sıralıyor. Böylece beklenmedik bir görev çıksa bile planını güncelleyebiliyor.", prompt: "Nehir’in yöntemi ne işe yarıyor?", options: ["Bütün işleri bırakmasına", "Planını yeni görevlere göre uyarlamasına", "Daha az çalışmasına", "Teslim tarihlerini değiştirmesine"], answer: 1, explanation: "Öncelik sırası planın güncellenmesini kolaylaştırıyor." },
    ],
    listening: [
      { prompt: "Okuma kulübü ne sıklıkla farklı bir kitap seçiyor?", options: ["Her hafta", "Her ay", "Her gün", "Yılda bir"], answer: 0, explanation: "Konuşmacı her hafta yeni bir kitap seçtiklerini söylüyor." },
      { prompt: "Toplantı neden küçük gruplara ayrıldı?", options: ["Kitap çok kısa olduğu için", "Kütüphane kapandığı için", "Herkesin fikrini dinlemek için", "Katılımcılar geç kaldığı için"], answer: 2, explanation: "Küçük grupların amacı herkesin fikrini dinlemek." },
      { prompt: "Toplantının küçük gruplarda yapılması neyi sağlıyor?", options: ["Herkesin düşüncesini paylaşmasına fırsat vermeyi", "Kitap satın alınmasını", "Toplantının iptal edilmesini", "Yalnız yöneticinin konuşmasını"], answer: 0, explanation: "Kayıt, herkesin fikrini dinleme amacını açıkça belirtiyor." },
    ],
  },
  B2: {
    language: [
      { prompt: "Proje zamanında tamamlandı; ___ bütçe tahmin edilenden yüksek çıktı.", options: ["nitekim", "bununla birlikte", "dolayısıyla", "örneğin"], answer: 1, explanation: "İlk olumlu bilgiye karşıt bir sınırlılık ekleniyor." },
      { prompt: "Yazar, önerinin uygulanabilir ___ henüz yeterli veri bulunmadığını belirtiyor.", options: ["olduğuna göre", "olduğundan", "olup olmadığına ilişkin", "olduğu sırada"], answer: 2, explanation: "Belirsizliği aktaran ‘olup olmadığına ilişkin’ yapısı anlamca uygundur." },
      { prompt: "Ekip, takvimi değiştirmektense kapsamı daraltmayı tercih etti. Bu karar, ___ teslim tarihini korudu.", options: ["böylelikle", "oysa", "rağmen", "sözgelimi"], answer: 0, explanation: "Kapsamı daraltma, teslim tarihini korumanın aracıdır." },
    ],
    reading: [
      { passage: "Uzaktan çalışmanın verimliliği artırdığına ilişkin bulgular yaygınlaşsa da sonuçlar, görev türüne ve ekip içi iletişim düzenine göre değişiyor. Bu nedenle tek bir çalışma modelini her kuruma önermek güç.", prompt: "Yazarın temel savı hangisidir?", options: ["Uzaktan çalışma her durumda verimlidir.", "Verimlilik koşullara bağlı olduğundan tek model genellenemez.", "Ekip içi iletişim önemsizdir.", "Bulgular uzaktan çalışmayı desteklemiyor."], answer: 1, explanation: "Metin sonuçların koşullara bağlı olduğunu ve genellemenin güçlüğünü savunuyor." },
      { passage: "Arşiv belgelerinin sayısallaştırılması erişimi kolaylaştırdı. Ne var ki tarama kalitesi farklılıkları ve eski yazı karakterlerinin tanınmaması, araştırmacıların kimi kayıtları yine elle incelemesini gerektiriyor.", prompt: "Sayısallaştırmanın hangi sınırı belirtiliyor?", options: ["Belgeler artık erişilemiyor.", "Bazı kayıtlar kalite ve tanıma sorunları nedeniyle elle inceleniyor.", "Araştırmacılar arşiv kullanmıyor.", "Eski belgeler tamamen silindi."], answer: 1, explanation: "Metin tarama kalitesi ve karakter tanıma sorunlarının sürdüğünü anlatıyor." },
      { passage: "Eleştirmen, romanın anlatımını yer yer yavaş bulsa da karakterlerin kararlarını açıklayan ayrıntıların metne inandırıcılık kattığını düşünüyor.", prompt: "Eleştirmenin değerlendirmesi nasıl özetlenebilir?", options: ["Tamamen olumsuzdur.", "Bir eleştiriye rağmen güçlü bir yönü teslim eder.", "Romanı hızlı bulur.", "Karakterleri inandırıcı bulmaz."], answer: 1, explanation: "Yavaşlık eleştirisi ile inandırıcılık övgüsü birlikte sunuluyor." },
    ],
    listening: [
      { prompt: "Bisiklet projelerinin amaçlarından biri nedir?", options: ["Taksi kullanımını artırmak", "Gürültüyü azaltmak", "Alışveriş merkezleri açmak", "Yolları daraltmak"], answer: 1, explanation: "Projeler hava kirliliğini ve gürültüyü azaltmayı amaçlıyor." },
      { prompt: "Bisiklet kullanımının kalıcı olması için ne gerekiyor?", options: ["Yalnızca birkaç yol yapmak", "Bisikletleri farklı renklere boyamak", "Güvenli güzergâhlar ve toplu taşımayla bağlantı", "Şehir merkezini araçlara kapatmak"], answer: 2, explanation: "Güvenli güzergâhlar ve toplu taşımayla bağlantı gerekli görülüyor." },
      { prompt: "Kayıtta bisiklet projelerinin azaltmayı hedeflediği iki sorun hangileri?", options: ["Trafik ve park sorunu", "Hava kirliliği ve gürültü", "Yol uzunluğu ve maliyet", "Toplu taşıma ve güvenlik"], answer: 1, explanation: "Konuşmacı hava kirliliği ile gürültüyü birlikte anıyor." },
    ],
  },
};

export const QUESTION_BANK: readonly ChoiceItem[] = LEVELS.flatMap((level) =>
  SKILLS.flatMap((skill) =>
    content[level][skill].map((item, index) => {
      const source = skill === "listening" ? LISTENING_SOURCES[level] : undefined;
      return {
        ...item,
        ...(source
          ? {
              audioUrl: source.audioUrl,
              audioDurationSeconds: source.durationSeconds,
              audioSource: source.source,
            }
          : {}),
        id: `${skill}-${level.toLowerCase()}-${index + 1}`,
        level,
        skill,
        phase: (index < 2 ? "scan" : "verification") as Phase,
      };
    }),
  ),
);

export const WRITING_TASKS: readonly ProductionTask[] = [
  { id: "writing-message", skill: "writing", title: "Kısa mesaj", prompt: "Bir arkadaşına hafta sonu buluşmayı öneren mesaj yaz. Zamanı, yeri ve önerinin nedenini belirt.", minutes: 7, maxChars: 1800 },
  { id: "writing-opinion", skill: "writing", title: "Gerekçeli görüş", prompt: "Şehrinde daha fazla yeşil alan mı, daha fazla otopark mı yapılmalı? Görüşünü gerekçeler ve bir örnekle açıkla.", minutes: 13, maxChars: 3500 },
];

export const SPEAKING_TASKS: readonly ProductionTask[] = [
  { id: "speaking-introduction", skill: "speaking", title: "Günlük yaşamını anlat", prompt: "Günlük yaşamında sevdiğin bir etkinliği ve bunun senin için neden önemli olduğunu anlat. Bu bağımsız anlatım görevidir; karşılıklı konuşma değildir.", minutes: 3 },
  { id: "speaking-opinion", skill: "speaking", title: "Bir tercihi gerekçelendir", prompt: "Yaşamak için büyük şehir mi küçük şehir mi tercih edersin? Görüşünü nedenler ve örnekle açıkla. Bu bağımsız anlatım görevidir; karşılıklı konuşma değildir.", minutes: 3 },
];

export const sections = ["scan", "verification", "writing", "speaking"] as const;
