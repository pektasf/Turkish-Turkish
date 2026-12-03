export type TestQuestion = {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  skill: "Dil bilgisi" | "Kelime" | "Okuma" | "Kullanım" | "Dinleme";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  audioUrl?: string;
  transcript?: string;
};

/**
 * Genel seviye tespit sınavı.
 * 20 soru; A1, A2, B1 ve B2 düzeylerinde dengeli olarak beşer soru.
 * Sorular dil bilgisi, zamanlar, kelime/ifade bilgisi ve okuma-anlama becerilerini birlikte ölçer.
 */
export const testQuestions: TestQuestion[] = [
  { id: "placement-a1-1", level: "A1", skill: "Kullanım", question: "‘Benim adım Maria. Senin adın …?’ cümlesi nasıl tamamlanır?", options: ["ne", "kim", "nasıl", "nerede"], answer: 0, explanation: "Bir kişinin adını sormak için ‘Senin adın ne?’ kalıbı kullanılır." },
  { id: "placement-a1-2", level: "A1", skill: "Dil bilgisi", question: "‘Ankara … yaşıyorum.’ cümlesinde boşluğa hangisi gelir?", options: ["-dan", "-da", "-ı", "-e"], answer: 1, explanation: "Bir yerde bulunmayı anlatmak için bulunma hâli eki -da/-de kullanılır: Ankara’da yaşıyorum." },
  { id: "placement-a1-3", level: "A1", skill: "Dil bilgisi", question: "‘Ben her sabah saat yedide …’ cümlesi nasıl tamamlanır?", options: ["kalkarım", "kalktım", "kalkacağım", "kalksam"], answer: 0, explanation: "Her sabah tekrarlanan bir alışkanlık olduğu için geniş zaman kullanılır: kalkarım." },
  { id: "placement-a1-4", level: "A1", skill: "Dil bilgisi", question: "‘Dün markete …’ cümlesinde doğru seçenek hangisidir?", options: ["gidiyorum", "gideceğim", "gittim", "gitmeliyim"], answer: 2, explanation: "‘Dün’ geçmiş zamanı gösterir; birinci tekil kişi için doğru biçim ‘gittim’dir." },
  { id: "placement-a1-5", level: "A1", skill: "Okuma", question: "‘Ali hafta sonu parka gidiyor. Parkta arkadaşlarıyla futbol oynuyor.’ Ali hafta sonu nereye gidiyor?", options: ["Markete", "Parka", "Okula", "Kütüphaneye"], answer: 1, explanation: "İlk cümlede Ali’nin hafta sonu parka gittiği açıkça belirtiliyor." },

  { id: "placement-a2-1", level: "A2", skill: "Dil bilgisi", question: "‘Yarın arkadaşlarımla sinemaya …’ cümlesi nasıl tamamlanır?", options: ["gittim", "gidiyorum", "gideceğim", "gitmişim"], answer: 2, explanation: "‘Yarın’ gelecek zamanı gösterir; planlanan eylem için ‘gideceğim’ uygundur." },
  { id: "placement-a2-2", level: "A2", skill: "Dil bilgisi", question: "‘Şu anda kardeşimle telefonda …’ cümlesinde doğru seçenek hangisidir?", options: ["konuştum", "konuşuyorum", "konuşacağım", "konuşsam"], answer: 1, explanation: "‘Şu anda’ devam eden eylemi gösterir; şimdiki zamanın doğru biçimi ‘konuşuyorum’dur." },
  { id: "placement-a2-3", level: "A2", skill: "Dil bilgisi", question: "‘İki yıldır İstanbul’da …’ cümlesi nasıl tamamlanır?", options: ["yaşıyorum", "yaşadım", "yaşayacağım", "yaşasam"], answer: 0, explanation: "‘İki yıldır’ geçmişte başlayıp hâlâ devam eden durumu anlatır; bu nedenle ‘yaşıyorum’ kullanılır." },
  { id: "placement-a2-4", level: "A2", skill: "Dil bilgisi", question: "‘Bu çanta diğer çantadan …’ cümlesinde doğru seçenek hangisidir?", options: ["hafif", "daha hafif", "en hafif", "hafifçe"], answer: 1, explanation: "İki varlığı karşılaştırırken ‘daha …’ yapısı kullanılır: diğer çantadan daha hafif." },
  { id: "placement-a2-5", level: "A2", skill: "Okuma", question: "‘Yağmur çok yağdığı için pikniğe gitmedik. Evde film izledik.’ Pikniğe neden gitmedik?", options: ["Film izlemek istemediğimiz için", "Yağmur çok yağdığı için", "Piknik alanı kapalı olduğu için", "Evde olmadığımız için"], answer: 1, explanation: "‘-dığı için’ yapısı nedeni bildirir; pikniğe gitmeme nedeni yağmurun çok yağmasıdır." },

  { id: "placement-b1-1", level: "B1", skill: "Dil bilgisi", question: "‘Dün seni aradığımda sen …’ cümlesinde doğru seçenek hangisidir?", options: ["uyuyorsun", "uyuyordun", "uyuyacaksın", "uyumuşsun"], answer: 1, explanation: "Geçmişte belirli bir anda devam eden eylem için geçmişte süreklilik bildiren ‘uyuyordun’ kullanılır." },
  { id: "placement-b1-2", level: "B1", skill: "Dil bilgisi", question: "‘Bu kitabı daha önce … mıydın?’ cümlesinde doğru seçenek hangisidir?", options: ["okuyor", "okumuş", "okur", "okuyacak"], answer: 1, explanation: "Geçmişteki bir deneyimi sormak için ‘okumuş muydun?’ biçimindeki öğrenilen geçmiş zaman kullanılır." },
  { id: "placement-b1-3", level: "B1", skill: "Dil bilgisi", question: "‘Düzenli çalışırsan sınavda …’ cümlesi nasıl tamamlanır?", options: ["başarılı olursun", "başarılı oldun", "başarılı oluyordun", "başarılı olmuşsun"], answer: 0, explanation: "Genel ya da mümkün bir koşulun sonucunu anlatmak için ‘-sa/-se’ ve geniş zaman birlikte kullanılır." },
  { id: "placement-b1-4", level: "B1", skill: "Okuma", question: "‘Yeni bir dil öğrenirken hata yapmak normaldir. Hatalarını fark edip tekrar deneyen kişiler zamanla daha rahat konuşur.’ Parçanın ana fikri nedir?", options: ["Dil öğrenirken hiç hata yapılmaz.", "Hata yapmak ve yeniden denemek öğrenme sürecinin parçasıdır.", "Sadece kelime ezberlemek yeterlidir.", "Rahat konuşmak için hiç pratik yapmamak gerekir."], answer: 1, explanation: "Parça, hataların normal olduğunu ve tekrarın gelişmeye katkı sağladığını vurgular." },
  { id: "placement-b1-5", level: "B1", skill: "Kullanım", question: "‘Hava soğuk olmasına … dışarıda yürüyüş yaptık.’ cümlesinde doğru seçenek hangisidir?", options: ["çünkü", "rağmen", "dolayı", "kadar"], answer: 1, explanation: "Beklenen durumun tersini anlatmak için ‘-masına rağmen’ yapısı kullanılır." },

  { id: "placement-b2-1", level: "B2", skill: "Dil bilgisi", question: "‘Daha erken yola çıksaydık, toplantıya …’ cümlesi nasıl tamamlanır?", options: ["yetişiyoruz", "yetişeceğiz", "yetişebilirdik", "yetişmişiz"], answer: 2, explanation: "Gerçekleşmemiş geçmiş koşulun olası sonucunu anlatmak için ‘-seydik’ ve ‘-ebilirdik’ yapıları kullanılır." },
  { id: "placement-b2-2", level: "B2", skill: "Dil bilgisi", question: "‘Toplantı iptal edilmiş.’ cümlesi konuşanın hangi anlamı verdiğini gösterir?", options: ["Konuşan toplantıyı kesinlikle kendisi iptal etti.", "Konuşan iptal bilgisine sonradan ulaşmış olabilir.", "Toplantı şu anda devam ediyor.", "Toplantı gelecekte kesinlikle yapılacak."], answer: 1, explanation: "‘-miş’ eki burada konuşanın bilgiyi sonradan öğrendiğini ya da başkasından duyduğunu düşündürür." },
  { id: "placement-b2-3", level: "B2", skill: "Dil bilgisi", question: "‘Toplantının ertelenmesi, ekipteki planları değiştirdi.’ cümlesinde altı çizili yapı hangi görevdedir?", options: ["İsim-fiil ve özne", "Zarf-fiil ve dolaylı tümleç", "Sıfat-fiil ve yüklem", "Bağlaç ve nesne"], answer: 0, explanation: "‘Ertelenmesi’ fiilden türemiş bir isim-fiildir ve cümlenin öznesi olarak kullanılmıştır." },
  { id: "placement-b2-4", level: "B2", skill: "Okuma", question: "‘Uzaktan çalışma, çalışanlara zaman kazandırabilir. Bununla birlikte, ekip içi iletişimin düzenli biçimde sürdürülmesi gerekir.’ Parçaya göre aşağıdakilerden hangisi doğrudur?", options: ["Uzaktan çalışma her sorunu kendiliğinden çözer.", "Uzaktan çalışmanın yararı vardır; ancak iletişim için ek düzenleme gerekebilir.", "Uzaktan çalışmada ekip iletişimi tamamen gereksizdir.", "Çalışanlar uzaktan çalışınca zaman kazanamaz."], answer: 1, explanation: "‘Bununla birlikte’ ifadesi, zaman kazanma yararına karşı iletişimin düzenli tutulması gerektiğini ekler." },
  { id: "placement-b2-5", level: "B2", skill: "Kelime", question: "‘Kısa vadeli kazanç uğruna uzun vadeli riskleri göz ardı etmemeliyiz.’ cümlesinde ‘göz ardı etmek’ ne demektir?", options: ["Dikkate almamak", "Açıkça açıklamak", "Önceden planlamak", "Bir başkasına devretmek"], answer: 0, explanation: "‘Göz ardı etmek’ bir durumu dikkate almamak veya yok saymak anlamına gelir." },
];
