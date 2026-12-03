import { testQuestions, type TestQuestion } from "@/data/testQuestions";

export type TestType = "placement" | "grammar" | "vocabulary" | "reading" | "conversation" | "listening";

export type TestDefinition = {
  id: TestType;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  duration: string;
  questionCount: number;
  tone: "navy" | "mustard" | "terra" | "olive" | "plum";
  icon: "route" | "grammar" | "word" | "reading" | "conversation" | "listening";
  questions: TestQuestion[];
};

const grammarQuestions: TestQuestion[] = [
  { id: "grammar-1", level: "A1", skill: "Dil bilgisi", question: "‘Ben her sabah saat yedide …’ cümlesi nasıl tamamlanır?", options: ["uyanırım", "uyandım", "uyanacağım", "uyansam"], answer: 0, explanation: "Her sabah tekrarlanan bir alışkanlık olduğu için geniş zaman kullanılır: uyanırım." },
  { id: "grammar-2", level: "A2", skill: "Dil bilgisi", question: "‘Yarın arkadaşlarımla sinemaya …’ cümlesi nasıl tamamlanır?", options: ["gittim", "gidiyorum", "gideceğim", "gitmişim"], answer: 2, explanation: "‘Yarın’ gelecek zamanı gösterir; ‘gideceğim’ planlanmış gelecek eylemi anlatır." },
  { id: "grammar-3", level: "B1", skill: "Dil bilgisi", question: "‘Bu kitabı daha önce …’ cümlesi nasıl tamamlanır?", options: ["okuyorum", "okumuştum", "okuyacağım", "okursam"], answer: 1, explanation: "Geçmişteki başka bir olaydan daha önce gerçekleşen eylem için öğrenilen geçmişin hikâyesi uygundur." },
  { id: "grammar-4", level: "B1", skill: "Dil bilgisi", question: "‘Daha çok pratik yaparsan, daha rahat …’ cümlesi nasıl tamamlanır?", options: ["konuşabilirsin", "konuştun", "konuşuyorsun", "konuşmuştun"], answer: 0, explanation: "Şart cümlesinin sonucu için ‘-ebilirsin’ olasılık ve yeterlilik anlamı verir." },
  { id: "grammar-5", level: "B2", skill: "Dil bilgisi", question: "‘Toplantı başlamadan önce raporu …’ cümlesi nasıl tamamlanır?", options: ["göndermelisin", "gönderiyordun", "göndermişsin", "gönderirsen"], answer: 0, explanation: "Bir zorunluluğu ifade etmek için gereklilik kipi ‘-melisin’ kullanılır." },
  { id: "grammar-6", level: "B2", skill: "Dil bilgisi", question: "‘Her ne kadar yorgun … projeyi tamamladı.’ cümlesi nasıl tamamlanır?", options: ["olduğu için", "olsa da", "olduğunda", "olacaksa"], answer: 1, explanation: "‘Her ne kadar … olsa da’ yapısı karşıtlık kurar: yorgun olmasına rağmen tamamladı." },
];

const vocabularyQuestions: TestQuestion[] = [
  { id: "word-1", level: "A1", skill: "Kelime", question: "‘Eczane’ kelimesi hangi yeri anlatır?", options: ["İlaç alınan yer", "Kitap okunan yer", "Uçak beklenen yer", "Yemek pişirilen yer"], answer: 0, explanation: "Eczane, ilaç ve sağlık ürünlerinin satıldığı yerdir." },
  { id: "word-2", level: "A2", skill: "Kelime", question: "‘Biraz dinlenmeye ihtiyacım var.’ cümlesinde ‘ihtiyaç’ ne demektir?", options: ["Gereksinim", "Tatil", "Karar", "Davet"], answer: 0, explanation: "İhtiyaç, gerekli olan şey veya gereksinim anlamına gelir." },
  { id: "word-3", level: "B1", skill: "Kelime", question: "‘Bu davranışı oldukça nazik buldum.’ cümlesinde ‘nazik’ kelimesinin karşıtı hangisidir?", options: ["Kibar", "Düşünceli", "Kaba", "Sakin"], answer: 2, explanation: "Nazik ve kibar kelimelerinin karşıtı kaba kelimesidir." },
  { id: "word-4", level: "B1", skill: "Kelime", question: "‘Konuyu etraflıca ele aldık.’ cümlesinde ‘etraflıca’ ne anlatır?", options: ["Kısaca", "Ayrıntılı biçimde", "Tesadüfen", "Hızlıca"], answer: 1, explanation: "Etraflıca; ayrıntılı, kapsamlı ve bütün yönleriyle demektir." },
  { id: "word-5", level: "B2", skill: "Kelime", question: "‘Bu kararın sonuçları öngörülebilir değildi.’ cümlesinde ‘öngörülebilir’ ne demektir?", options: ["Önceden tahmin edilebilir", "Kolayca değiştirilebilir", "Hemen uygulanabilir", "Gizlice hazırlanabilir"], answer: 0, explanation: "Öngörmek bir şeyin sonucunu önceden tahmin etmek anlamına gelir." },
  { id: "word-6", level: "B2", skill: "Kelime", question: "‘İddiasını somut verilerle destekledi.’ cümlesinde ‘somut’ kelimesine en yakın anlam hangisidir?", options: ["Belirsiz", "Gerçek ve kanıtlanabilir", "Duygusal", "Geçici"], answer: 1, explanation: "Somut; görülebilen, ölçülebilen veya kanıtlanabilen anlamına gelir." },
];

const readingQuestions: TestQuestion[] = [
  { id: "reading-1", level: "A1", skill: "Okuma", question: "‘Ayşe bugün işe gitmedi çünkü hastaydı.’ Ayşe neden işe gitmedi?", options: ["Tatil olduğu için", "Hasta olduğu için", "Geç kaldığı için", "İşi olmadığı için"], answer: 1, explanation: "‘Çünkü hastaydı’ bölümü işe gitmeme nedenini açıklar." },
  { id: "reading-2", level: "A2", skill: "Okuma", question: "‘Otobüs saat sekizde kalkıyor. Yolculuk yaklaşık iki saat sürüyor.’ Otobüs şehre saat kaçta varır?", options: ["08.00", "09.00", "10.00", "12.00"], answer: 2, explanation: "Saat 08.00’de başlayan ve iki saat süren yolculuk 10.00’da tamamlanır." },
  { id: "reading-3", level: "B1", skill: "Okuma", question: "‘Kütüphane sessizdi, bu nedenle sınava çalışmak için ideal bir yerdi.’ Metne göre kütüphane neden uygundu?", options: ["Çok kalabalık olduğu için", "Sessiz olduğu için", "Gece açık olduğu için", "Çalışma masaları olduğu için"], answer: 1, explanation: "‘Bu nedenle’ ifadesinden önceki neden kütüphanenin sessiz olmasıdır." },
  { id: "reading-4", level: "B2", skill: "Okuma", question: "‘Yeni uygulama işleri hızlandırıyor; ancak kullanıcıların alışması biraz zaman alabilir.’ Cümlede hangi ilişki vardır?", options: ["Neden-sonuç", "Karşılaştırma", "Olumlu yön ve olası sınırlılık", "Sıralama"], answer: 2, explanation: "‘Ancak’ uygulamanın faydasına karşı olası bir zorluğu getirir." },
  { id: "reading-5", level: "B2", skill: "Okuma", question: "‘Kent bahçeleri yalnızca gıda üretmez; komşular arasında dayanışmayı da güçlendirir.’ Ana fikir nedir?", options: ["Kent bahçeleri pahalıdır.", "Kent bahçeleri sadece tarım içindir.", "Kent bahçelerinin sosyal ve üretimle ilgili faydaları vardır.", "Komşular bahçeleri sevmez."], answer: 2, explanation: "Cümle hem gıda üretimini hem komşuluk ilişkilerine katkıyı vurgular." },
];

const conversationQuestions: TestQuestion[] = [
  { id: "conversation-1", level: "A1", skill: "Kullanım", question: "Birisi sana ‘Hoş geldin!’ dediğinde en doğal cevap hangisidir?", options: ["Hoş bulduk!", "Güle güle!", "Afiyet olsun!", "Geçmiş olsun!"], answer: 0, explanation: "‘Hoş geldin’ ifadesine gelen kişi ‘Hoş bulduk’ diye karşılık verir." },
  { id: "conversation-2", level: "A2", skill: "Kullanım", question: "Birinden tekrar etmesini isterken hangisini söyleyebilirsin?", options: ["Biraz yavaşlar mısın?", "Ne kadar güzel!", "Sana katılıyorum.", "Eline sağlık."], answer: 0, explanation: "‘Biraz yavaşlar mısın?’ karşıdaki kişiden daha yavaş konuşmasını isteyen nazik bir ifadedir." },
  { id: "conversation-3", level: "B1", skill: "Kullanım", question: "Bir fikre kibarca katılmadığını nasıl söylersin?", options: ["Kesinlikle sus!", "Bu konuda farklı düşünüyorum.", "Sen hiçbir şey bilmiyorsun.", "Bunu anlamadım, git."], answer: 1, explanation: "‘Bu konuda farklı düşünüyorum’ hem açık hem de saygılı bir karşı çıkma ifadesidir." },
  { id: "conversation-4", level: "B2", skill: "Kullanım", question: "Resmî bir toplantıda söz almak için hangisi uygundur?", options: ["Bir şey diyeceğim, susun.", "Müsaadenizle bu noktaya kısa bir ek yapmak isterim.", "Ben konuşacağım, bekleyin.", "Neyse, ben anlatayım."], answer: 1, explanation: "‘Müsaadenizle…’ yapısı resmî bağlamda kibarca söz istemek için uygundur." },
  { id: "conversation-5", level: "B2", skill: "Kullanım", question: "Bir öneriyi kabul ederken en doğal ifade hangisidir?", options: ["Bana fark etmez, hiç dinlemiyorum.", "Bence de uygun, bunu deneyebiliriz.", "Sen bilirsin, umurumda değil.", "Öneri yapmak yasak."], answer: 1, explanation: "‘Bence de uygun, bunu deneyebiliriz’ hem onay hem de ortak eylem anlamı taşır." },
];

const listeningQuestions: TestQuestion[] = [
  { id: "listening-a1-1", level: "A1", skill: "Dinleme", audioUrl: "/audio/listening-market-a1.wav", transcript: "Lina: Her cumartesi sabahı pazara gidiyorum. Domates, elma ve peynir alıyorum.", question: "Lina ne zaman pazara gidiyor?", options: ["Her cumartesi sabahı", "Her pazar akşamı", "Her cuma öğleden sonra", "Her gün öğle vakti"], answer: 0, explanation: "Lina, her cumartesi sabahı pazara gittiğini söylüyor." },
  { id: "listening-a1-2", level: "A1", skill: "Dinleme", audioUrl: "/audio/listening-market-a1.wav", transcript: "Lina: Her cumartesi sabahı pazara gidiyorum. Domates, elma ve peynir alıyorum.", question: "Lina pazardan hangisini almıyor?", options: ["Domates", "Elma", "Peynir", "Ekmek"], answer: 3, explanation: "Metinde domates, elma ve peynir var; ekmekten söz edilmiyor." },
  { id: "listening-a2-1", level: "A2", skill: "Dinleme", audioUrl: "/audio/listening-bus-a2.wav", transcript: "Yarın sabah şehir merkezine giden otobüse bineceğim. Bankadan sonra kitabevine uğrayacağım.", question: "Konuşmacı şehir merkezine ne zaman gidecek?", options: ["Bu akşam", "Yarın sabah", "Yarın akşam", "Gelecek hafta"], answer: 1, explanation: "Konuşmacı yarın sabah şehir merkezine giden otobüse bineceğini söylüyor." },
  { id: "listening-a2-2", level: "A2", skill: "Dinleme", audioUrl: "/audio/listening-bus-a2.wav", transcript: "Yarın sabah şehir merkezine giden otobüse bineceğim. Bankadan sonra kitabevine uğrayacağım.", question: "Konuşmacı bankadan sonra nereye gidecek?", options: ["Parkına", "Kafeye", "Kitabevine", "Otogara"], answer: 2, explanation: "Metinde bankadan sonra kitabevine uğrayacağı belirtiliyor." },
  { id: "listening-b1-1", level: "B1", skill: "Dinleme", audioUrl: "/audio/listening-library-b1.wav", transcript: "Okuma kulübümüz her hafta farklı bir kitap seçiyor. Herkesin fikrini dinlemek için toplantıyı küçük gruplara ayırdık.", question: "Okuma kulübü ne sıklıkla farklı bir kitap seçiyor?", options: ["Her gün", "Her hafta", "Her ay", "Yılda iki kez"], answer: 1, explanation: "Metinde her hafta farklı bir kitap seçildiği belirtiliyor." },
  { id: "listening-b1-2", level: "B1", skill: "Dinleme", audioUrl: "/audio/listening-library-b1.wav", transcript: "Okuma kulübümüz her hafta farklı bir kitap seçiyor. Herkesin fikrini dinlemek için toplantıyı küçük gruplara ayırdık.", question: "Toplantı neden küçük gruplara ayrıldı?", options: ["Kitap çok kısa olduğu için", "Kütüphane kapandığı için", "Herkesin fikrini dinlemek için", "Katılımcılar geç kaldığı için"], answer: 2, explanation: "Metinde, herkesin fikrini dinlemek için küçük gruplara ayrıldığı belirtiliyor." },
  { id: "listening-b2-1", level: "B2", skill: "Dinleme", audioUrl: "/audio/listening-city-b2.wav", transcript: "Şehirlerde bisiklet projeleri hava kirliliğini ve gürültüyü azaltmayı amaçlıyor. Kalıcı kullanım için güvenli güzergâhlar ve toplu taşımayla bağlantı gerekiyor.", question: "Şehirlerde bisiklet projelerinin amaçlarından biri aşağıdakilerden hangisidir?", options: ["Taksi kullanımını artırmak", "Gürültüyü azaltmak", "Yeni alışveriş merkezleri açmak", "Yolları daraltmak"], answer: 1, explanation: "Projelerin hava kirliliğini ve gürültüyü azaltmayı amaçladığı söyleniyor." },
  { id: "listening-b2-2", level: "B2", skill: "Dinleme", audioUrl: "/audio/listening-city-b2.wav", transcript: "Şehirlerde bisiklet projeleri hava kirliliğini ve gürültüyü azaltmayı amaçlıyor. Kalıcı kullanım için güvenli güzergâhlar ve toplu taşımayla bağlantı gerekiyor.", question: "Metne göre bisiklet kullanımının kalıcı olması için ne gereklidir?", options: ["Yalnızca birkaç bisiklet yolu yapmak", "Bisikletleri farklı renklere boyamak", "Güvenli güzergâhları ve toplu taşımayla bağlantıyı geliştirmek", "Şehir merkezini araçlara kapatmak"], answer: 2, explanation: "Metne göre güvenli güzergâhlar ve toplu taşımayla bağlantı birlikte gereklidir." },
];

export const testDefinitions: TestDefinition[] = [
  { id: "placement", title: "Genel seviye tespit sınavı", shortTitle: "Genel seviye", description: "A1-B2 arasındaki yönünü görmek için hazırlanmış 20 soruluk ön değerlendirme.", detail: "4 bölüm · dil bilgisi · okuma", duration: "15 dk", questionCount: testQuestions.length, tone: "navy", icon: "route", questions: testQuestions },
  { id: "grammar", title: "Dil bilgisi kontrolü", shortTitle: "Dil bilgisi", description: "Zamanları, ekleri ve cümle yapılarını ne kadar rahat kullandığını gör.", detail: "A1’den B2’ye 6 yapı", duration: "4 dk", questionCount: grammarQuestions.length, tone: "mustard", icon: "grammar", questions: grammarQuestions },
  { id: "vocabulary", title: "Kelime hazinesi", shortTitle: "Kelime", description: "Günlük ve akademik Türkçede kelime anlamlarını bağlam içinde ölç.", detail: "Anlam, zıtlık ve bağlam", duration: "4 dk", questionCount: vocabularyQuestions.length, tone: "terra", icon: "word", questions: vocabularyQuestions },
  { id: "reading", title: "Okuma ve anlama", shortTitle: "Okuma", description: "Kısa metinlerde ana fikir, neden-sonuç ve anlam ilişkilerini yakala.", detail: "A1’den B2’ye 5 metin", duration: "4 dk", questionCount: readingQuestions.length, tone: "olive", icon: "reading", questions: readingQuestions },
  { id: "conversation", title: "Günlük iletişim", shortTitle: "İletişim", description: "Gerçek hayatta selamlaşma, rica, fikir belirtme ve resmî dil ifadelerini seç.", detail: "Günlük ve resmî bağlam", duration: "4 dk", questionCount: conversationQuestions.length, tone: "plum", icon: "conversation", questions: conversationQuestions },
  { id: "listening", title: "Dinleme ve anlama", shortTitle: "Dinleme", description: "A1’den B2’ye özgün Türkçe kayıtları dinleyerek ayrıntı, neden ve ana fikirleri yakala.", detail: "A1-B2 · 4 özgün kayıt", duration: "8 dk", questionCount: listeningQuestions.length, tone: "olive", icon: "listening", questions: listeningQuestions },
];
