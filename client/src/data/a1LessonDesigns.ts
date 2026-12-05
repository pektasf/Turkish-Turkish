export type A1LessonPractice = { title: string; prompt: string; options: string[]; correctAnswer: string; hint: string; feedback: string };
export type A1LessonDesign = { lesson_id: string; title: string; goal: string; can_do: string[]; vocabulary: {term:string;meaning:string;example:string}[]; patterns: string[]; input_text: string; flow: string[]; practices: A1LessonPractice[]; output_task: string; assessment: string; existing_data_alignment: string; privacy_accessibility: string[] };

// Derived without modifying the canonical curriculum, legacy reading checks, or writing criteria.
export const a1LessonDesigns: Record<string, A1LessonDesign> = {
  "a1-3": {
    "assessment": "Görev kontrol listesi: altı eylemin tümü yer alıyor ve anlaşılır sırada; en az iki zaman/sıra ifadesi kullanılmış; günlük planın ana anlamı anlaşılır. Okuma kontrolü: Mert’in akşam yaptığı eylem ‘evde dinlenmek’tir. Yanlış yanıtta kısa, metne dayalı ipucu ve yeniden deneme ver. Küçük yazım/biçim hatası anlamı bozmadıkça başarısızlık sayılmaz. Bu biçimlendirici ürün kontrolüdür; CEFR sertifika veya yeterlik kararı değildir. Öz değerlendirme, kanıtın yerine geçmez.",
    "can_do": [
      "Kısa bir günlük planı okuyup veya sunulan yazılı dinleme alternatifiyle takip edip altı eylemi sıraya koyabilirim.",
      "Sabah, sonra, akşam gibi ifadelerle altı eylemi sıralayabilirim.",
      "Kısa bir rutin metninde belirli bir eylemin ne zaman yapıldığını bulabilirim."
    ],
    "existing_data_alignment": "Kesin müfredat kimliği: a1-3; ünite adı: ‘Günlük hayat’; tema: günlük rutin ve temel eylemler. Hedef korunmuştur: ‘Gününü ve temel alışkanlıklarını altı eylemi doğru sıraya koyarak anlatır.’ Mevcut materyal ID’si: a1UnitMaterials[\"a1-3\"] (listeningText, readingText, speakingPrompt, writingGuidance); mevcut dinleme metni sabah yedide uyanma, kahvaltı, işe gitme/çalışma, akşam dinlenme ve gece uyuma içerir; mevcut okuma metni Mert’in rutinidir. Mevcut reading check ID’si: a1UnitReadingChecks[\"a1-3\"] — ‘Mert akşam ne yapıyor?’ doğru cevap ‘Evde dinleniyor.’, distractor ‘Kahvaltı yapıyor.’ Mevcut writing criteria ID’si: a1UnitWritingCriteria[\"a1-3\"] — eylem grubu ve zaman/sıra ifadesi grubu, minimumGroups 2, minimumLength 30, minimumSentences 4. Yazma görevi bu ölçütlerin içerik yönünü korur; hedefte değişiklik önermez. Uygulama bu iki grubu ve uzunluk/cümle gereğini denetleyecekse kayıtlı ölçütleri esas alır; görev ölçütünü atlamaz.",
    "flow": [
      "1 dk — Hedef ve bağlam: Mert’in günlük planını tanıt; ders sonunda altı eylemi sıraya koyup iki zaman/sıra ifadesi kullanacağını açıkla. Gerçek kişisel rutinini paylaşma zorunlu değil; örnek karakter kullanılabilir.",
      "4 dk — Kelime: Altı temel eylemi ve sabah/sonra/akşam/gece/öğleden sonra ifadelerini örneklerle tanıt. Önce anlamı eşleştir, ardından kısa cümlede gör.",
      "3 dk — Mikro-kalıp: Zaman+eylem ve sonra+eylem kalıplarını metinden göster. Olumsuz/sıklık örnekleri yalnızca tanıma düzeyinde; geniş zaman açıklamasını büyütme.",
      "4 dk — Girdi metni: Metni oku veya yazılı transkript olarak takip et. Mert’in rutinini anlama sorusunu yanıtla; cevap dayanağı metinde gösterilir. Ses kaydı mevcut olduğu iddia edilmez.",
      "5 dk — Kontrollü pratik: İki etkileşimli etkinlikte zaman/eylem eşleştir ve eylem kartlarını sıraya koy. Her yanıttan sonra doğru yanıt ve kısa açıklama ver; yanlışta metin ipucuyla yeniden deneme sun.",
      "4 dk — Üretime hazırlık: Model cümleleri kullanarak altı eylem için zaman çizelgesi oluştur; en az iki zaman/sıra ifadesini seç. İsterse Mert veya başka hayali bir kişi üzerinden çalış.",
      "5 dk — Üretim: Altı eylemi doğru sırada içeren kısa günlük plan yaz veya sözlü anlatım için metin taslağı hazırla; en az iki zaman/sıra ifadesi kullan. Bu taslak ses kaydı alındığı anlamına gelmez.",
      "2 dk — Öz değerlendirme ve bitiriş: Altı eylemi sıraya koyabildim mi, iki zaman/sıra ifadesi kullandım mı? Öğrenci kendi yanıtını kontrol listesiyle gözden geçirir; eksik noktaya yeniden deneme bağlantısı alır. Toplam yaklaşık 28 dakika."
    ],
    "goal": "Öğrenci tanıdık günlük rutin bağlamında altı temel eylemi doğru sıraya koyar ve gününü en az iki zaman/sıra ifadesiyle kısa, anlaşılır biçimde anlatır. Müfredattaki hedef değişmez.",
    "input_text": "Mert’in günü: Mert sabah saat yedide uyanır. Sonra kahvaltı yapar. Saat sekizde işe gider ve öğleden sonra çalışır. İşten sonra evde dinlenir. Akşam ailesiyle yemek yer. Gece saat onda uyur. Pazar günü işe gitmez; evde kitap okur. Her gün aynı şeyleri yapmaz, ama sabah kahvaltı eder ve gece uyur. Görev: Eylemleri sıraya koy ve Mert’in akşam ne yaptığını bul. Bu ders için sağlanan metindir; kayıtlı ses olduğu varsayılmaz. Ses yoksa bu yazılı/transkript alternatifiyle ilerle.",
    "lesson_id": "a1-3",
    "output_task": "Mert veya seçtiğin hayali bir kişi için kısa günlük plan yaz ya da sözlü anlatım taslağı hazırla. Altı eylemi doğru sırada kullan: uyanmak, kahvaltı yapmak, işe gitmek, çalışmak, dinlenmek, uyumak. En az iki zaman/sıra ifadesi ekle (ör. sabah, sonra, akşam, gece). Gerçek günlük programını veya kişisel bilgilerini paylaşmak gerekmez; yazılı yanıt alternatif üretim kanıtıdır.",
    "patterns": [
      "Zaman + eylem: “Sabah uyanırım.” (Örneklerdeki biçimi fark et; ekleri genişçe inceleme.)",
      "Sonra + eylem: “Sonra kahvaltı yaparım.”",
      "Olumsuz ve sıklık farkındalığı: “Akşam çalışmam.” / “Bazen dinlenirim.” (Bu örnekleri anlama ve basitçe deneme düzeyinde tut.)"
    ],
    "practices": [
      {
        "title": "Anlama seçimi",
        "prompt": "Mert akşam ne yapıyor?",
        "options": [
          "Evde dinleniyor.",
          "Kahvaltı yapıyor.",
          "İşe gidiyor."
        ],
        "correctAnswer": "Evde dinleniyor.",
        "hint": "Metinde akşamdan önceki eylemi bul.",
        "feedback": "Doğru. Metinde “İşten sonra evde dinlenir” diyor; akşam dinlenir."
      },
      {
        "title": "Sıralı eylem kartları",
        "prompt": "Eylemleri Mert’in günündeki sıraya koy.",
        "options": [
          "uyanmak → kahvaltı yapmak → işe gitmek → çalışmak → dinlenmek → uyumak",
          "kahvaltı yapmak → uyanmak → dinlenmek → işe gitmek → uyumak → çalışmak",
          "işe gitmek → kahvaltı yapmak → uyanmak → uyumak → dinlenmek → çalışmak"
        ],
        "correctAnswer": "uyanmak → kahvaltı yapmak → işe gitmek → çalışmak → dinlenmek → uyumak",
        "hint": "Önce sabahı, sonra öğleden sonrayı ve geceyi düşün.",
        "feedback": "Doğru sıra. Metinde Mert önce uyanır, sonra kahvaltı yapar; işe gider ve öğleden sonra çalışır. İşten sonra dinlenir, gece uyur."
      },
      {
        "title": "Zamanla eşleştirme",
        "prompt": "Zamanları uygun eylemlerle eşleştir.",
        "options": [
          "gece—uyumak; akşam—dinlenmek",
          "gece—kahvaltı yapmak; akşam—işe gitmek",
          "gece—çalışmak; akşam—uyumak"
        ],
        "correctAnswer": "gece—uyumak; akşam—dinlenmek",
        "hint": "Metinde gece ve akşam yaptığı eylemleri bul.",
        "feedback": "Doğru eşleştirme. Metinde “Gece saat onda uyur” ve “İşten sonra evde dinlenir” deniyor."
      }
    ],
    "privacy_accessibility": [
      "Öğrenciden gerçek rutin, iş yeri, aile bilgisi veya başka mahrem veri istenmez; Mert ya da hayali karakter kullanılabilir.",
      "Ses kaydı/gerçek kayıt bulunduğu iddia edilmez. Ses sağlanmadığında metin/transkript alternatifi açıkça belirtilir; metinle çalışma dinleme kanıtı olarak etiketlenmez.",
      "Etkinlikler klavyeyle tamamlanabilir; sürükle-bırak zorunlu değildir. Doğru/yanlış durumu yalnız renkle değil metinle de açıklanır.",
      "Odak sırası ve ekran okuyucu etiketleri gözetilir; hareket hassasiyeti için animasyonsuz kullanım desteklenir. Zaman baskısı veya tek denemelik kilit yoktur.",
      "Öğrenci yazılı/sözlü taslak seçebilir; yanıtların kaydedildiği varsayılmaz ve otomatik kontrol dil yeterliği onayı gibi gösterilmez."
    ],
    "title": "Günlük hayat: Günümü sıraya koyuyorum",
    "vocabulary": [
      {
        "term": "uyanmak",
        "meaning": "to wake up / uykudan kalkmak.",
        "example": "Örnek: Sabah saat yedide uyanırım."
      },
      {
        "term": "kahvaltı yapmak",
        "meaning": "to have breakfast / sabah yemeği yemek.",
        "example": "Örnek: Sonra kahvaltı yaparım."
      },
      {
        "term": "işe gitmek",
        "meaning": "to go to work / iş yerine gitmek.",
        "example": "Örnek: Sabah işe giderim."
      },
      {
        "term": "çalışmak",
        "meaning": "to work / iş yapmak.",
        "example": "Örnek: Öğleden sonra çalışırım."
      },
      {
        "term": "dinlenmek",
        "meaning": "to rest / ara verip rahatlamak.",
        "example": "Örnek: Akşam evde dinlenirim."
      },
      {
        "term": "uyumak",
        "meaning": "to sleep / uykuya dalmak.",
        "example": "Örnek: Gece uyurum."
      },
      {
        "term": "sabah",
        "meaning": "morning / günün erken bölümü.",
        "example": "Örnek: Sabah uyanırım."
      },
      {
        "term": "sonra",
        "meaning": "then, after / bir şeyden daha sonra.",
        "example": "Örnek: Kahvaltıdan sonra işe giderim."
      },
      {
        "term": "akşam",
        "meaning": "evening / günün son bölümü.",
        "example": "Örnek: Akşam dinlenirim."
      },
      {
        "term": "gece",
        "meaning": "night / akşamdan sonraki karanlık zaman.",
        "example": "Örnek: Gece uyurum."
      },
      {
        "term": "öğleden sonra",
        "meaning": "afternoon / öğle vaktinden sonraki zaman.",
        "example": "Örnek: Öğleden sonra çalışırım."
      }
    ]
  },
  "a1-4": {
    "assessment": "Biçimlendirici kontrol: (1) okuma kanıtında mevcut a1-4 adres kontrolü doğru yanıtlanır: daire 3 numara; (2) kontrollü pratikte oda/yer ve eşya konumu doğru eşleştirilir; (3) üretim 3–5 kısa cümle içerir, bir yer ve eşya/adres alanını belirtir, en az iki konum ilişkisi kullanır ve anlamı anlaşılır biçimde aktarır. Doğru yanıtın metinsel dayanağı gösterilir; yanlış yanıtta hedefli ipucu ve yeniden deneme verilir. Küçük yazım hataları anlamı bozmadıkça tek başına başarısızlık nedeni değildir. Otomatik biçim kontrolü dil yeterliği kararı veya resmî CEFR değerlendirmesi değildir. Öz değerlendirme ayrı tutulur; tek toplam quiz puanı kullanılmaz.",
    "can_do": [
      "Kısa ev ve yakın çevre metninden oda ve konum bilgilerini bulabilirim.",
      "Basit bir adres kartındaki mahalle, sokak, bina ve daire bilgilerini okuyabilirim.",
      "Bir oda veya yakındaki bir yeri 3–5 kısa cümleyle, en az iki konum ilişkisi kullanarak tarif edebilirim.",
      "Odamda veya seçtiğim hayali örnekte ne olduğunu ve ne olmadığını basitçe söyleyebilirim."
    ],
    "existing_data_alignment": "Müfredat kimliği a1-4; kesin ünite adı ‘Ev ve şehir’. Müfredat hedefi aynen korunmuştur: ‘Evini, odalarını ve yakın çevresini basit cümlelerle tarif eder.’ Mevcut materyal ID: a1UnitMaterials[\"a1-4\"] (dinleme: ‘Evimin yanında küçük bir park var. Salon evin girişinde. Mutfak salonun yanında.’; okuma: ‘Adres: Çınar Mahallesi, 12. Sokak No: 8, Daire 3.’; speakingPrompt ve writingGuidance kayıtlıdır). Mevcut okuma kontrolü ID: a1UnitReadingChecks[\"a1-4\"] — ‘Daire kaç numara?’ / doğru yanıt ‘3 numara.’ / çeldirici ‘13 numara.’ Mevcut yazma ölçütü ID: a1UnitWritingCriteria[\"a1-4\"] — üç içerik grubu: ev/oda/yer; eşya/adres alanı; konum/var-yok; minimumGroups 3, minimumLength 25, minimumSentences 3. Örnek görev ve değerlendirme bu ölçütleri görünür kılar; müfredat hedefi veya veri kimliği değiştirilmez. Kaynak listeningText kısa olduğundan, 40–90 kelimelik genişletilmiş öğretim metni yeni ders girdisi olarak sunulmuştur; kayıtlı mevcut metin aynı kapsamda kullanılır. pathway_scope sınırına uygun olarak yalnız bu A1 ünitesi tasarlanmış; kod, ilerleme, profil, kalıcı öğrenci yanıtı veya üst seviye içeriği kapsam içine alınmamıştır.",
    "flow": [
      "1. Hedef ve bağlam — 2 dk: Hayali Ada’nın evini ve yakın çevresini tarif etme görevi tanıtılır. Öğrenci oda/yer örneği seçebilir; gerçek evini veya adresini paylaşması istenmez.",
      "2. Kelime — 4 dk: 8–10 temel kelimeyi resim veya kısa örnek cümleyle tanı; öğrenci her kelimeyi bağlamına eşler. Adres alanlarının hayali örnek olduğu belirtilir.",
      "3. Mikro-kalıp — 4 dk: Var/yok ve iki konum kalıbı kısa örneklerde fark edilir; yalnız üç mikro-kalıp kullanılır, hâl ekleri için kapsamlı kural anlatımı yapılmaz.",
      "4. Girdi metni — 5 dk: Ada’nın kısa metnini oku; varsa TTS seçeneğiyle dinle. Öğrenci parkın yerini ve odadaki eşyaları bulur, sonra adres kartından daire numarasını belirler.",
      "5. Kontrollü pratik — 6 dk: İki etkileşimli eşleştirme/tamamlama etkinliğinde konum cümlesi kur ve metinden adres bilgisini seç. Yanlışta ipucu, açıklama ve yeniden deneme sunulur.",
      "6. Üretim — 5 dk: Hayali bir oda veya yakın çevreyi 3–5 kısa cümleyle tarif et; en az iki konum ilişkisi ve bir var/yok cümlesi kullan. İsterse verilen Ada örneğini düzenle.",
      "7. Öz değerlendirme — 2 dk: Öğrenci ‘adres kartında temel bilgiyi bulabiliyorum’ ve ‘iki konum ilişkisiyle tarif edebiliyorum’ ifadelerini ayrı ayrı değerlendirir; öz değerlendirme tek başına başarı kanıtı sayılmaz.",
      "8. Bitiriş — 2 dk: Okuma, kontrollü pratik ve üretim kanıtları ayrı gösterilir; eksik ölçüt varsa ilgili kısa etkinliğe dönüp tekrar deneme seçeneği sunulur. Toplam yaklaşık 30 dakika; süre baskısı yoktur."
    ],
    "goal": "Öğrenci, evini, odalarını veya yakın çevresindeki bir yeri basit ve anlaşılır cümlelerle tarif eder; adres kartındaki temel yer bilgilerini bulur.",
    "input_text": "Dinleme/okuma metni (yaklaşık 57 kelime): Merhaba, ben Ada. Evim Çınar Mahallesi’nde. Evimin yanında küçük bir park var. Evde bir salon, bir mutfak ve bir oda var. Salon evin girişinde. Mutfak salonun yanında. Odamda bir yatak ve bir masa var. Masanın üstünde bir kitap var. Sokakta bir kafe var, ama evimin içinde kafe yok. Adres kartımda Çınar Mahallesi, 12. Sokak, bina numarası 8 ve daire numarası 3 yazıyor. Bu kısa metin, oda/ eşya ve yakın çevre konumlarını yakalama ile adres kartındaki temel alanları bulma görevleri içindir. Kaynakta bu dinleme içeriği metin olarak kayıtlıdır; hazır insan ses kaydı olduğu varsayılmaz. Seslendirme sunulursa TTS olarak etiketlenir ve transkript/yazılı alternatif her zaman kullanılabilir.",
    "lesson_id": "a1-4",
    "output_task": "Yeni bir arkadaşa göndereceğin kısa bir mesajda gerçek adresini vermeden, hayali bir oda veya yer seç ve 3–5 anlaşılır cümle yaz. Bir yer/oda, bir eşya veya adres alanı, en az iki konum ilişkisi ve var/yok kullan. Örnek başlangıç: ‘Ada’nın odasında bir yatak var. Masa yatağın yanında. Kitap masanın üstünde. Odanın içinde bir sandalye yok.’ Sözlü üretim seçeneği varsa yazılı alternatif de sunulur; kayıt alınmadıkça ses kaydı yapılmış gibi gösterilmez.",
    "patterns": [
      "[Yer]de [eşya/yer] var. / [Yer]de [eşya/yer] yok. — Bir yerde ne olduğunu veya olmadığını söyle: Odada masa var.",
      "[A], [B]nin yanında. — İki yerin/eşyanın konumunu belirt: Mutfak salonun yanında.",
      "[Eşya], [yer]in içinde / üstünde / karşısında. — Bir eşyanın yerini belirt: Kitap masanın üstünde."
    ],
    "practices": [
      {
        "title": "Konum eşleştir",
        "prompt": "Park evin ____ .",
        "options": [
          "yanında",
          "içinde",
          "karşısında"
        ],
        "correctAnswer": "yanında",
        "hint": "Metinde park ile ev arasındaki yeri anlatan cümleyi bul.",
        "feedback": "Doğru. ‘Evimin yanında küçük bir park var’ cümlesinde parkın evin yanında olduğu söyleniyor."
      },
      {
        "title": "Adres bilgisini bul",
        "prompt": "Daire kaç numara?",
        "options": [
          "3 numara.",
          "8 numara.",
          "13 numara."
        ],
        "correctAnswer": "3 numara.",
        "hint": "Adres kartında ‘daire numarası’ yazan bölüme bak.",
        "feedback": "Doğru. Adres kartında ‘daire numarası 3’ yazıyor."
      },
      {
        "title": "Var mı, yok mu?",
        "prompt": "Odamda masa var mı?",
        "options": [
          "Evet, var.",
          "Hayır, yok.",
          "Metinde bilgi yok."
        ],
        "correctAnswer": "Evet, var.",
        "hint": "Metindeki oda eşyalarını anlatan cümleyi yeniden oku.",
        "feedback": "Doğru. Metinde ‘Odamda bir yatak ve bir masa var’ deniyor; bu yüzden odada masa var mı?"
      }
    ],
    "privacy_accessibility": [
      "Gerçek ev adresi, tam konum, bina/daire numarası veya kişisel bilgi paylaşmak zorunlu değildir; yalnızca mevcut, açıkça hayali öğretim adresi kullanılır.",
      "Öğrenci yazılı üretimde kendi evi yerine Ada gibi hayali kişi, anonim örnek veya hazır kart seçebilir; gerçek kişi hakkında bilgi istenmez.",
      "TTS varsa cihazın ürettiği ses olarak açıkça etiketlenir; insan kaydı izlenimi verilmez. Transkript/yazılı alternatif her zaman erişilebilir olur.",
      "Tüm seçimler klavyeyle kullanılabilir; doğru/yanlış durumu yalnız renkle değil metinle de bildirilir. Ekran okuyucu için etiketler ve anlamlı odak sırası sağlanır.",
      "Zorunlu sürükle-bırak, zaman sınırı veya hareket animasyonu yoktur; reduced-motion tercihi gözetilir. Öğrenci etkinliği tekrar edebilir.",
      "Yanıtların kalıcı saklandığı veya telemetriye aktarıldığı varsayılmaz; öz değerlendirme gözlenmiş beceri kanıtının yerine geçmez."
    ],
    "title": "Ev ve şehir",
    "vocabulary": [
      {
        "term": "oda",
        "meaning": "room / oda",
        "example": "Örnek: Bu oda küçük."
      },
      {
        "term": "salon",
        "meaning": "living room / oturma odası",
        "example": "Örnek: Salon evin girişinde."
      },
      {
        "term": "mutfak",
        "meaning": "kitchen / yemek hazırlanan yer",
        "example": "Örnek: Mutfak salonun yanında."
      },
      {
        "term": "masa",
        "meaning": "table / masa",
        "example": "Örnek: Odada bir masa var."
      },
      {
        "term": "yatak",
        "meaning": "bed / yatak",
        "example": "Örnek: Yatak odada."
      },
      {
        "term": "sokak",
        "meaning": "street / yol",
        "example": "Örnek: Çınar Sokak burada."
      },
      {
        "term": "mahalle",
        "meaning": "neighborhood / şehirde bir çevre",
        "example": "Örnek: Çınar Mahallesi büyük."
      },
      {
        "term": "adres",
        "meaning": "address / bir yerin yazılı bilgisi",
        "example": "Örnek: Adres kartında sokak ve numara var."
      },
      {
        "term": "yanında",
        "meaning": "next to / hemen yakınında",
        "example": "Örnek: Park evin yanında."
      },
      {
        "term": "içinde",
        "meaning": "in, inside / bir yerin iç bölümünde",
        "example": "Örnek: Masada değil, kutunun içinde."
      }
    ]
  },
  "a1-5": {
    "assessment": "Biçimlendirici kontrol listesi: (1) özgün menü/fiyat listesinden ürünleri doğru bulur, (2) en az iki ürün için miktar ve birim fiyatı belirtir, (3) ara toplam/genel toplamı doğru hesaplar ve 50 TL örnek bütçeyi aşmaz, (4) en az bir nazik sipariş kalıbı kullanır. Mevcut müfredat değerlendirmesi en az iki ürünü belirtme hâliyle isteme, miktar, fiyat ve bütçeyi aşmayan toplamı doğru söyleme/yazmayı hedefler; küçük yazım farkı anlamı bozmadıkça başarısızlık sayılmaz. Kayıtlı materyalden ayrıca mevcut okuma kontrolü doğruymuş gibi ölçülmemelidir; bu tasarımdaki menü sorusu, girdi metniyle tutarlı yeni biçimlendirici kontroldür. Öz değerlendirme tek başına kanıt değildir; tek toplam puan yeterlik veya CEFR kararı olarak sunulmaz.",
    "can_do": [
      "Kısa bir fiyat listesinden ürün adlarını ve fiyatları bulabilirim.",
      "Bir ürünün miktarını ve fiyatını sorup söyleyebilirim.",
      "En az iki ürünü nazik bir kalıpla sipariş edebilirim.",
      "Birim fiyatları kullanarak toplamı hesaplayıp örnek bütçeyle karşılaştırabilirim."
    ],
    "existing_data_alignment": "Kimlik a1-5; kesin ünite adı ‘Yemek, alışveriş ve sipariş’. Amaç/hedef, ‘Basit bir menüden seçim yapar, miktar ve fiyat sorar, nazikçe sipariş verir ve bütçesini kontrol eder’ hedefidir. Mevcut materyal ID’si: a1UnitMaterials[\"a1-5\"] (listeningText, readingText, speakingPrompt, writingGuidance); dinleme metni simit/ayran fiyat örneği, okuma metni mahalle kafe fiyat listesi, 50 TL bütçe ve en az iki ürün görevi korunur. Mevcut okuma kontrolü ID’si: a1UnitReadingChecks[\"a1-5\"] — ‘Çarşamba saat 16.00’da nerede?’ / ‘Kütüphanede.’ Kaynakta verilen a1-5 okuma metni kafe menüsüdür ve bu sorunun yanıtını desteklemez; bu uyuşmazlık açıkça kaydedilmiştir, kontrol ünitenin menü okuma kanıtı diye kullanılmamıştır. Mevcut yazma ölçütü ID’si: a1UnitWritingCriteria[\"a1-5\"] — dört içerik grubu (ürün; miktar; para/fiyat/toplam; nazik sipariş), minimumGroups 4, minimumLength 30, minimumSentences 3, requireDistinctGroupSentences true. Tasarım bu ölçütleri korur; müfredat hedefini değiştirmez.",
    "flow": [
      "1. Hedef ve bağlam (2 dk): Pazar/manav veya kafe sahnesini ve hedefi göster. Gerçek alışveriş bilgisi ya da bütçe paylaşmanın gerekmediğini; tüm fiyatların öğretim için örnek olduğunu açıkla.",
      "2. Kelime (4 dk): Sekiz kelimeyi kısa örneklerle tanıt. Önce ürün/miktar/fiyat/toplam gruplarını eşleştir; yeni kelimeleri görsel varsa metin etiketiyle de sun.",
      "3. Mikro-kalıp (4 dk): Üç kısa soru ve sipariş kalıbını örnekle. Ürün adının değişebildiğini göster; ekleri kapsamlı gramer konusu hâline getirme.",
      "4. Girdi metni (4 dk): 40–90 kelimelik manav konuşmasını sessizce oku veya sentetik TTS ile dinle; transkript sürekli erişilebilir olsun. Ürün, miktar ve birim fiyat bilgilerini işaretle.",
      "5. Kontrollü pratik (5 dk): Fiyat listesi ve kısa soru-cevap pratiklerini tamamla. Her yanıtta kısa dayanak, ipucu ve sınırsız yeniden deneme sun.",
      "6. Üretim (5 dk): Özgün fiyat listesinden en az iki ürün seçerek miktar, birim fiyat ve toplamı içeren, 50 lirayı aşmayan örnek liste yaz; ardından bir siparişi nazikçe ifade et. İstenirse verilen hayali müşteri kartını kullan.",
      "7. Öz değerlendirme (2 dk): Öğrenci menüden seçim, nazik sipariş ve toplam kontrolü can-do maddelerini kendi öğrenme yansıması olarak işaretler; bu işaretler performans kanıtı yerine geçmez.",
      "8. Bitiriş (1 dk): Tamamlanan kanıt alanlarını ayrı göster; eksik alan için ilgili pratikte yeniden deneme bağlantısı ver. Bu tasarım ürün içi öğrenme etkinliğidir, resmî sertifika veya CEFR kararı değildir."
    ],
    "goal": "Öğrenci özgün bir menü veya fiyat listesinden ürün seçer; basit miktar ve fiyat soruları sorar, en az iki ürünü nazikçe sipariş eder ve toplamı 50 liralık örnek bütçeyle karşılaştırır. Bu görev, müfredattaki ünite hedefini korur.",
    "input_text": "Aşağıdaki örnek, kısa bir manav alışverişi konuşmasıdır; amaç ürün, miktar ve fiyat bilgisini bulmaktır. Bu dosyada bu ünite için kayıtlı ses bulunmuyor. Metni okuyarak ilerle; varsa tarayıcı TTS’i yalnızca sentetik ses seçeneği olarak sunulmalı, kayıtlı insan sesi diye tanıtılmamalı.\n\nMüşteri: Merhaba. Elma ne kadar?\nSatıcı: Kilosu 12 lira.\nMüşteri: Bir kilo elma ve iki tane simit alabilir miyim?\nSatıcı: Simidin tanesi 8 lira.\nMüşteri: Toplam kaç lira?\nSatıcı: Elma 12, simitler 16 lira. Toplam 28 lira.\nMüşteri: Teşekkür ederim.",
    "lesson_id": "a1-5",
    "output_task": "Öğretim için verilen özgün fiyat listesinden en az iki ürün seç. 50 TL örnek bütçeyi aşmadan her ürün için miktarı ve birim fiyatı yaz; ara toplamları ve genel toplamı göster. Sonra bir ürünü ‘alabilir miyim?’ veya ‘istiyorum’ kalıbıyla nazikçe sipariş et. Örnek: ‘İki çay (2 × 8 = 16 TL) ve bir tost (22 TL). Toplam 38 TL. Bir tost alabilir miyim?’ Gerçek alışveriş, gelir veya kişisel bütçe bilgisi istenmez.",
    "patterns": [
      "Ne kadar? / Kaç lira? — fiyat sorma: Bu çay ne kadar?",
      "[Sayı] + [ürün]-ı/-i/-u/-ü + istiyorum. — ürünü belirtme ve isteme: Bir çayı istiyorum. (Örnek biçim; uyumlu başka doğal söyleyişler kabul edilir.)",
      "[Ürün] alabilir miyim? — nazik sipariş: Bir simit alabilir miyim?"
    ],
    "practices": [
      {
        "title": "Menüden bul (kontrollü okuma)",
        "prompt": "Menüdeki fiyatlara göre bir tost ve iki çayın toplam fiyatını seç.",
        "options": [
          "38 TL",
          "46 TL",
          "30 TL"
        ],
        "correctAnswer": "38 TL",
        "hint": "Tostun fiyatını bul. İki çayın fiyatını da ekle.",
        "feedback": "Doğru. Tost 22 TL, çay 8 TL’dir. Menüdeki fiyatlara göre toplam 38 TL olur."
      },
      {
        "title": "Miktar ve fiyat diyaloğu (kontrollü etkileşim/simülasyon)",
        "prompt": "Simitin tanesi 8 TL. İki simit için uygun sipariş ve toplamı seç.",
        "options": [
          "İki simit alabilir miyim? Toplam 16 lira.",
          "Bir simit alabilir miyim? Toplam 8 lira.",
          "İki simit alabilir miyim? Toplam 12 lira."
        ],
        "correctAnswer": "İki simit alabilir miyim? Toplam 16 lira.",
        "hint": "Önce iki simitin toplam fiyatını hesapla. Nazik bir sipariş kalıbı düşün.",
        "feedback": "Doğru. İki simit 16 TL’dir (8 × 2). ‘Alabilir miyim?’ nazik bir sipariş kalıbıdır."
      },
      {
        "title": "Bütçeyi kontrol et (kontrollü hesaplama)",
        "prompt": "Bir çorba ve iki ayranın fiyatını hesapla. Toplamı 50 TL bütçeyle karşılaştır.",
        "options": [
          "Hayır, toplam 38 TL; 12 TL kalır.",
          "Evet, toplam 56 TL; bütçe aşılır.",
          "Hayır, toplam 28 TL; 22 TL kalır."
        ],
        "correctAnswer": "Hayır, toplam 38 TL; 12 TL kalır.",
        "hint": "İki ayranın fiyatını bul ve çorbanın fiyatına ekle. Sonra 50 TL ile karşılaştır.",
        "feedback": "Doğru. Çorba 18 TL, iki ayran 20 TL’dir; toplam 38 TL olur ve 50 TL’yi aşmaz."
      }
    ],
    "privacy_accessibility": [
      "Gerçek ad, sipariş geçmişi, gelir, konum veya kişisel bütçe bilgisi isteme; örnek menü ve 50 TL bütçe yalnızca öğretim senaryosudur.",
      "Yazılı üretim için hayali müşteri/rol kartı ve örnek yanıt sun; öğrenci kendi gerçek tercihlerini açıklamak zorunda değildir.",
      "Mevcut veri metin içerir, kayıtlı ses olduğunu varsayma. TTS sunulursa sentetik ses olarak etiketle ve yazılı transkripti eşdeğer seçenek olarak tut.",
      "Tüm pratikler klavyeyle tamamlanabilsin; renk tek başına doğru/yanlış bildirmesin; durumlar ekran okuyucuya metinle duyurulsun.",
      "Zaman baskısı veya zorunlu sürükle-bırak kullanma; metin, sayı ve fiyatları küçük ekranda okunabilir biçimde sun; reduced-motion tercihini gözet.",
      "Öğrenci yanıtlarının kalıcı olarak saklandığını veya analiz edildiğini varsayma; otomatik kontrolü sınırlı, biçimlendirici geri bildirim olarak açıkla."
    ],
    "title": "Yemek, alışveriş ve sipariş",
    "vocabulary": [
      {
        "term": "simit",
        "meaning": "bread ring; küçük bir ekmek türü.",
        "example": "Örnek: Bir simit, lütfen."
      },
      {
        "term": "ayran",
        "meaning": "yogurt drink; yoğurtlu soğuk içecek.",
        "example": "Örnek: Bir ayran alabilir miyim?"
      },
      {
        "term": "çorba",
        "meaning": "soup; sıcak sıvı yemek.",
        "example": "Örnek: Çorba 18 lira."
      },
      {
        "term": "menü",
        "meaning": "menu; yiyecek ve fiyat listesi.",
        "example": "Örnek: Menüye bakıyorum."
      },
      {
        "term": "tane",
        "meaning": "piece; sayılabilen ürün adedi.",
        "example": "Örnek: İki tane simit istiyorum."
      },
      {
        "term": "kilo",
        "meaning": "kilogram; ağırlık ölçüsü.",
        "example": "Örnek: Bir kilo elma alıyorum."
      },
      {
        "term": "fiyat",
        "meaning": "price; bir ürün için ödenen para.",
        "example": "Örnek: Fiyat kaç lira?"
      },
      {
        "term": "toplam",
        "meaning": "total; bütün ürünlerin birlikte tutarı.",
        "example": "Örnek: Toplam 26 lira."
      }
    ]
  },
  "a1-6": {
    "assessment": "Görev kontrol listesi: en az iki hobi/tercih anlaşılır biçimde yer alıyor; bir tercih ‘çünkü’ veya eşdeğer basit nedenle açıklanıyor; davette gün, saat ve yer bulunuyor; son cümle A1 planından en az bir bilgiyi doğru bağlıyor. Mevcut yazma ölçütü dört içerik grubundan en az dördünü, en az 35 karakter ve en az 3 cümleyi hedefler; ölçüt biçimsel ön kontrolüdür, dil uzmanı değerlendirmesi veya resmî CEFR eşiği değildir. Duyuru okuma kontrolünde öğrenci metinden gün/saat/yer ve katılım bilgisini bulur. Eksik veya yanlış yanıtta hedefli ipucu ve yeniden deneme sun; anlamı koruyan küçük biçim hatası tek başına başarısızlık nedeni değildir. Öz değerlendirmeyi ayrı göster.",
    "can_do": [
      "Kısa bir etkinlik duyurusundan gün, saat, yer ve katılım bilgisini bulurum.",
      "İki hobimi söyler ve bir tercihimi ‘çünkü’ ile açıklarım.",
      "Bir kişiyi gün, saat ve yer belirterek davet ederim.",
      "Planımı A1 boyunca öğrendiğim kişisel bilgi veya rutinle ilişkilendiririm."
    ],
    "existing_data_alignment": "Kimlik a1-6; kesin ünite adı ‘Hobiler, tercihler ve davetler’. Curriculum hedefi korunmuştur: hobileri ve tercihleri basit nedenlerle anlatma, davet etme ve A1 bilgisini kısa planda birleştirme. Mevcut materyal: a1UnitMaterials[\"a1-6\"] — listeningText: ‘Cumartesi film izlemeyi ve parkta yürümeyi seviyorum. Saat üçte parka gitmek ister misin? Sonra çay içebiliriz.’; readingText: ‘Hafta sonu duyurusu: Cumartesi saat 15.00’te parkta kısa yürüyüş ve kitap sohbeti var. Katılım ücretsiz. İstersen arkadaşını davet edebilirsin.’; speakingPrompt ve writingGuidance aynı kimlikte. Mevcut reading check ID: a1UnitReadingChecks[\"a1-6\"] (question: ‘Alışveriş listesindeki toplam nedir?’, answer: ‘45 lira.’, distractor: ‘15 lira.’); bu soru a1-6 duyuru içeriğiyle uyumsuzdur, tasarım hedefi değiştirmeden okuma görevini duyuruya dayandırır ve mevcut mismatch’i not eder. Mevcut writing criteria ID: a1UnitWritingCriteria[\"a1-6\"] (4 grup; minimumGroups 4; minimumLength 35; minimumSentences 3).",
    "flow": [
      "1 dk — Hedef ve bağlam: Hafta sonu için bir arkadaşla plan yapma senaryosu sun. Hedefleri ve 20–25 dakikalık tahmini süreyi göster; gerçek kişisel bilgi vermek gerekmediğini açıkla.",
      "4 dk — Kelime: Sekiz kelimeyi kısa Türkçe açıklama, kolay İngilizce karşılık ve örnekle göster; öğrenci kelimeyi örnek cümleyle eşleştirir.",
      "3 dk — Mikro-kalıp: En fazla üç kalıbı örnekten fark ettir: hobi söyleme, çünkü ile tercih nedeni, ister misin? ile davet. Ek/gramer paradigması anlatma.",
      "4 dk — Girdi metni: Mevcut kısa davet metnini yazılı olarak sun; isteğe bağlı TTS varsa cihaz sesi olduğunu belirt ve transkripti görünür tut. Ardından duyuruyu oku; gün, saat, yer, katılım bilgisini işaretle.",
      "6 dk — Kontrollü pratik: İki etkileşimli pratikte kelime/kalıp seç, kartları sırala ve kısa yanıt kur; her yanlışta ipucu, kısa açıklama ve yeniden deneme ver.",
      "4 dk — Üretim: Öğrenci hayali bir kişi kullanarak iki hobi/tercih, bir çünkü nedeni, gün-saat-yer içeren davet ve A1 rutin/kişisel bilgiyle bir bağlantı yazar veya söyler.",
      "2 dk — Öz değerlendirme: Öğrenci hobi, neden, davet ayrıntıları ve A1 bağlantısından hangilerini yapabildiğini işaretler; bu öz değerlendirme görev kanıtının yerine geçmez.",
      "1 dk — Bitiriş: Eksik ölçüte göre hedefli tekrar bağlantısı ve nazik tamamlanma geri bildirimi sun; tek puanı yeterlik veya resmî CEFR kararı gibi gösterme."
    ],
    "goal": "Öğrenci hobilerini ve tercihlerini basit nedenlerle anlatır, bir kişiyi gün-saat-yer belirterek etkinliğe davet eder ve A1 boyunca öğrendiği bilgileri kısa bir hafta sonu planında birleştirir.",
    "input_text": "Yazılı girdi / okuma-dinleme alternatifi (kaynakta kayıtlı ses yoktur; listeningText mevcut materyalidir, TTS sunulursa kayıt diye adlandırılmaz): ‘Cumartesi film izlemeyi ve parkta yürümeyi seviyorum. Saat üçte parka gitmek ister misin? Sonra çay içebiliriz.’ Metin görevi: Hobileri, davet edilen günü-saatini-yerini ve etkinlikten sonraki öneriyi fark etmek. Okuma duyurusu: ‘Hafta sonu duyurusu: Cumartesi saat 15.00’te parkta kısa yürüyüş ve kitap sohbeti var. Katılım ücretsiz. İstersen arkadaşını davet edebilirsin.’ Bu duyuruda gün, saat, yer ve katılım bilgisini bul.",
    "lesson_id": "a1-6",
    "output_task": "Hayali bir kişi veya anonim örnek kullanarak kısa hafta sonu mesajı hazırla (en az 35 karakter ve en az 3 kısa cümle): iki hobi/tercih belirt; birini ‘çünkü’ ile nedenlendir; bir kişiyi gün, saat ve yer belirterek davet et; son cümlede A1 boyunca öğrendiğin kişisel bilgi veya rutinlerden birine bağlan. Örnek: ‘Ada film ve yürüyüş seviyor. Yürüyüşü tercih ediyor çünkü park güzel. Cumartesi saat üçte parka gitmek ister misin? Sabah kahvaltı yapıyorum, sonra geliyorum.’ Yazılı çıktı konuşma kaydı olarak gösterilmez; sözlü seçenek varsa kayıt alınmadığı sürece sistem ses kanıtı iddiası kurmaz.",
    "patterns": [
      "‘… seviyorum.’ — ‘Film izlemeyi seviyorum.’ Hobiyi söyle.",
      "‘… tercih ediyorum çünkü …’ — ‘Yürüyüşü tercih ediyorum çünkü hava güzel.’ Tercih ve kısa neden.",
      "‘… ister misin?’ — ‘Cumartesi saat üçte parka gitmek ister misin?’ Nazik davet; yanıt ‘Evet, isterim.’ veya ‘Teşekkürler, bugün gelemem.’ olabilir."
    ],
    "practices": [
      {
        "title": "Duyuru bilgisi seçimi",
        "prompt": "Duyuruyu oku. Gün, saat, yer ve katılım bilgilerini seç.",
        "options": [
          "Cumartesi / 15.00 / park / ücretsiz",
          "Pazar / 09.00 / kafe / ücretli",
          "Cuma / 18.00 / ev / ücretsiz"
        ],
        "correctAnswer": "Cumartesi / 15.00 / park / ücretsiz",
        "hint": "Duyurudaki gün, saat, yer ve katılım sözlerini bul.",
        "feedback": "Doğru. Duyuruda etkinlik için gün, saat ve yer belirtiliyor; katılım bilgisi de ayrıca yazılıyor."
      },
      {
        "title": "Daveti kur ve yanıtla",
        "prompt": "Kartlardaki bilgilerle bir davet oluştur ve uygun bir yanıt seç.",
        "options": [
          "Cumartesi saat üçte parkta yürüyüş yapmak ister misin? — Evet, isterim.",
          "Pazar saat dokuzda evde kitap okumak ister misin? — Hayır, gelemem.",
          "Cuma saat altıda kafede film ister misin? — Evet, isterim."
        ],
        "correctAnswer": "Cumartesi saat üçte parkta yürüyüş yapmak ister misin? — Evet, isterim.",
        "hint": "Davetinde gün, saat, yer ve etkinlik bilgisi olsun. ‘İster misin?’ kalıbını kullanabilirsin.",
        "feedback": "Doğru. Davette gün, saat, yer ve etkinlik bilgileri var. ‘İster misin?’ nazik bir davet kalıbıdır; ‘Evet, isterim’ kabul bildirir."
      }
    ],
    "privacy_accessibility": [
      "Gerçek ad, hobi, tercih, rutin veya başka kişisel veri paylaşımı zorunlu değildir; hayali kişi/anonim örnek ve hazır kartla görev tamamlanabilir.",
      "Ham öğrenci yanıtlarının saklandığı varsayılmaz; bu tasarım veri depolama veya telemetri kapsamı eklemez.",
      "Mevcut listeningText yazılı olarak/transkript halinde sunulur; varsa cihaz TTS’i kayıtlı insan sesi diye gösterilmez. Ses kullanamayanlar yazılı alternatifle ilerleyebilir.",
      "Tüm adımlar klavyeyle kullanılabilir; odak sırası ve düğme/alan adları açık olur, doğru-yanlış geri bildirimi yalnız renkle verilmez ve ekran okuyucuya metin olarak duyurulur.",
      "Zaman sınırı ve zorunlu sürükle-bırak yoktur; reduced-motion tercihi gözetilir, dar ekranda içerik okunabilir kalır."
    ],
    "title": "Hobiler, tercihler ve davetler",
    "vocabulary": [
      {
        "term": "film",
        "meaning": "movie / film; ‘Cumartesi film izliyorum.’",
        "example": "movie / film; ‘Cumartesi film izliyorum.’"
      },
      {
        "term": "müzik",
        "meaning": "music / müzik; ‘Müzik dinlemeyi seviyorum.’",
        "example": "music / müzik; ‘Müzik dinlemeyi seviyorum.’"
      },
      {
        "term": "spor",
        "meaning": "sport / spor; ‘Spor yapmayı seviyorum.’",
        "example": "sport / spor; ‘Spor yapmayı seviyorum.’"
      },
      {
        "term": "kitap",
        "meaning": "book / kitap; ‘Kitap okumayı seviyorum.’",
        "example": "book / kitap; ‘Kitap okumayı seviyorum.’"
      },
      {
        "term": "yürüyüş",
        "meaning": "walk / yürüyüş; ‘Parkta yürüyüş yapıyorum.’",
        "example": "walk / yürüyüş; ‘Parkta yürüyüş yapıyorum.’"
      },
      {
        "term": "hafta sonu",
        "meaning": "weekend / hafta sonu; ‘Hafta sonu boşum.’",
        "example": "weekend / hafta sonu; ‘Hafta sonu boşum.’"
      },
      {
        "term": "davet",
        "meaning": "invitation / davet; ‘Sana bir davetim var.’",
        "example": "invitation / davet; ‘Sana bir davetim var.’"
      },
      {
        "term": "birlikte",
        "meaning": "together / beraber; ‘Birlikte parka gidelim.’",
        "example": "together / beraber; ‘Birlikte parka gidelim.’"
      }
    ]
  },
  "a1-7": {
    "assessment": "Görev kanıtı: en az üç kişi/karakter için ilişki anlaşılır olmalı ve seçilen bir kişi iki temel özellikle tanımlanmalı. Alımlama kanıtı: mevcut okuma kontrolünde Eylül’ün yaptığı etkinliği bulur; kısa açıklama metindeki ‘Eylül müzik dinliyor’ cümlesine dayanır. Üretim, anlaşılabilirlik ve hedef içeriğe göre incelenir; küçük yazım hatası anlamı bozmadıkça başarısızlık nedeni değildir. Yanlış/eksik yanıtta hedefli ipucu ve yeniden deneme verilir. Öz değerlendirme ayrı yansımadır; bu ürün kontrolü resmî CEFR değerlendirmesi veya sertifika değildir.",
    "can_do": [
      "Kısa bir aile tanıtımında kişilerin ilişkilerini ayırt eder.",
      "Basit aile kartından bir kişinin ne yaptığını bulur.",
      "Bir kişiyi ilişkisi ve iki anlaşılır özelliğiyle tanıtır.",
      "Aile ya da yakın çevre posteri için en az üç kişi/karakteri ad yerine simgeyle gösterebilir."
    ],
    "existing_data_alignment": "Kimlik a1-7; kesin ünite adı ‘Aile ve insanlar’. Müfredat amacı korunmuştur: ailesini ve bir arkadaşını temel özellikleriyle tanıtma; görev ölçütü en az üç kişi/karakter için ilişki ve bir kişiyi iki özellikle tanıtma. Mevcut materyal ID: a1UnitMaterials[\"a1-7\"] — listeningText: ‘Bu benim kardeşim. Adı Eylül. O öğrenci ve müzik seviyor. Ailemizde farklı yaşlarda insanlar var.’; readingText: Ayşe’nin iki kardeşi Ali ve Eylül; speakingPrompt ve writingGuidance aynı kimlikte. Mevcut reading check ID: a1UnitReadingChecks[\"a1-7\"] — ‘Eylül ne yapıyor?’ doğru yanıt ‘Müzik dinliyor.’, çeldirici ‘Kitap okuyor.’ Mevcut writing criteria ID: a1UnitWritingCriteria[\"a1-7\"] — ilişki/aile kelime grubu ve kişi özelliği grubu; minimumGroups 2, minimumLength 25, minimumSentences 2. Bunlar mevcut ölçütlerdir; yeni görevde daha kısa sözlü/simgeli alternatif sunulması onları değiştirmez. Mevcut veride ses kaydı tanımı yoktur; listeningText metin olarak kalır, varsa TTS sentezlenmiş ses diye etiketlenir.",
    "flow": [
      "1. Hedef ve bağlam (2 dk): Aile/yakınlar posteri bağlamını tanıt; hedefi ve hayali kişi ya da simge kullanma seçeneğini açıkla.",
      "2. Kelime (4 dk): On kelimeyi küçük gruplarla sun; ilişki ve özellik kelimelerini görsel yerine metin/simge desteğiyle eşleştir.",
      "3. Mikro-kalıp (3 dk): Üç kalıbı örneklerden fark ettir; kişi adı yerine simge/harf koyarak kısa model göster. Eklerin kapsamlı anlatımına girme.",
      "4. Girdi metni (4 dk): Metni oku; cihaz TTS'i varsa yalnızca sentezlenmiş ses seçeneği olarak sun. Kayıtlı ses yoktur; ses kullanılamazsa bu yazılı metin transkript/alternatiftir.",
      "5. Kontrollü pratik (4 dk): İki etkileşimli alıştırma yap; her yanıtta kısa açıklama, yanlışta ipucu ve yeniden deneme sağla.",
      "6. Üretim (5 dk): Hayali karakter kartı veya simgelerle en az üç kişi/karakteri ilişkilendir; bir kişiyi iki özellikle kısa tanıt.",
      "7. Öz değerlendirme (2 dk): Öğrenci ilişkiyi söyleyip bir kişiye iki özellik verebildiğini kendi yanıtına bakarak işaretler; öz beyan tek başına kanıt sayılmaz.",
      "8. Bitiriş (1 dk): Tamamlanan kanıtları beceri bazında özetle; eksik bir alan varsa hedefli tekrar öner. Toplam yaklaşık 25 dakika; süre esnektir."
    ],
    "goal": "Öğrenci aile veya yakın çevresinden seçtiği en az üç kişiyi/karakteri ilişkileriyle tanıtır ve bir kişiyi iki temel özellikle anlatır. Müfredattaki hedef değiştirilmez; gerçek kişiler yerine simge veya hayali karakter kullanılabilir.",
    "input_text": "Bu, Ada’nın hayali ailesi. Ailede üç kişi var: Ada, annesi ve kardeşi Efe. Ada öğrenci ve sakin. Annesi çalışıyor; o neşeli. Efe sekiz yaşında ve kitap okumayı seviyor. Ada’nın bir arkadaşı da var. Arkadaşının adı Deniz. Deniz genç ve müzik dinliyor. Bu kısa tanıtımda kişiler, aile ilişkileri ve iki temel özellik hakkında bilgi bulabilirsin. İsimler ve bilgiler öğretim için hayalidir.",
    "lesson_id": "a1-7",
    "output_task": "Hayali karakterleri veya simgeleri kullanarak küçük bir aile/yakınlar posteri hazırla. En az üç kişi/karakterin ilişkisini belirt; bir kişiyi iki temel özellikle tanıt. Örnek: ‘△ benim arkadaşım. △ öğrenci ve neşeli.’ İsim, yaş veya gerçek aile bilgisi paylaşmak gerekmez. Yazılı kısa not ya da sözlü sunum seçilebilir; kayıt alma özelliği yoksa ses kaydı yapılmış gibi gösterilmez.",
    "patterns": [
      "Bu, benim [annem/kardeşim/arkadaşım]. — Bir kişiyle ilişkinizi tanıtın.",
      "[Ad] [öğrenci/neşeli/sakin]. — Bir kişinin temel özelliğini söyleyin.",
      "Ailemde [üç kişi/iki kardeş] var. — Basit sayıda kişi olduğunu anlatın; sayıyı değiştirmek zorunlu değildir."
    ],
    "practices": [
      {
        "title": "İlişkiyi eşleştir (kontrollü, etkileşimli)",
        "prompt": "Cümledeki kişiyle doğru ilişkiyi eşleştir: ‘Bu, Efe’nin annesi.’",
        "options": [
          "anne",
          "kardeş",
          "arkadaş"
        ],
        "correctAnswer": "anne",
        "hint": "‘Annesi’ sözcüğüne dikkat et. Bu sözcük ailedeki hangi kişiyi anlatıyor?",
        "feedback": "Doğru. ‘Annesi’ sözcüğü, Efe’nin annesini anlatıyor."
      },
      {
        "title": "Kısa metinden bilgi bul (kontrollü, etkileşimli)",
        "prompt": "Eylül ne yapıyor? Metne göre seç.",
        "options": [
          "Müzik dinliyor.",
          "Kitap okuyor.",
          "Spor yapıyor."
        ],
        "correctAnswer": "Müzik dinliyor.",
        "hint": "Eylül’ün yaptığı etkinliği anlatan cümleyi bul. Eylem sözcüklerine bak.",
        "feedback": "Doğru. Metinde ‘Eylül müzik dinliyor’ deniyor."
      },
      {
        "title": "Özellik kartını tamamla (kontrollü, etkileşimli)",
        "prompt": "Cümlede boş bırakılan yere uygun bir özellik sözcüğü seç: ‘Deniz genç ve ___.’",
        "options": [
          "sakin",
          "neşeli",
          "öğretmen"
        ],
        "correctAnswer": "sakin",
        "hint": "‘Genç’ bir kişiyi anlatan özelliktir. Cümleyi tamamlayacak başka bir özellik düşün.",
        "feedback": "Doğru. ‘Genç’ ve ‘sakin’ Deniz’i anlatan iki özelliktir."
      }
    ],
    "privacy_accessibility": [
      "Gerçek aile, arkadaş, isim veya yaş bilgisi paylaşımı zorunlu değildir; hayali karakter, anonim harf veya simge kabul edilir.",
      "Öğrenci yanıtının kalıcı saklandığı varsayılmaz; ham yazı/ses kaydı toplama veya analiz etme bu tasarımda yoktur.",
      "Tüm seçimler klavye ile yapılabilir; sürükle-bırak şart değildir. Odak sırası ve düğme adları açık olur.",
      "Ses seçeneği varsa görünür yazılı metin/transkript alternatifi de sunulur; tarayıcı TTS'i insan kaydı diye tanıtılmaz.",
      "Renk tek başına doğru/yanlış bilgisi taşımaz; ekran okuyucuya metinsel geri bildirim verilir. Zaman baskısı ve başarıya bağlı animasyon kullanılmaz."
    ],
    "title": "Aile ve İnsanları Tanıtma",
    "vocabulary": [
      {
        "term": "aile",
        "meaning": "family; birlikte yaşayan veya yakın kişiler —",
        "example": "Örnek: Ailem büyük."
      },
      {
        "term": "anne",
        "meaning": "mother / anne —",
        "example": "Örnek: Bu, Ada’nın annesi."
      },
      {
        "term": "baba",
        "meaning": "father / baba —",
        "example": "Örnek: Bu, Efe’nin babası."
      },
      {
        "term": "kardeş",
        "meaning": "sibling / erkek veya kız kardeş —",
        "example": "Örnek: İki kardeşi var."
      },
      {
        "term": "arkadaş",
        "meaning": "friend / arkadaş —",
        "example": "Örnek: Mert benim arkadaşım."
      },
      {
        "term": "öğrenci",
        "meaning": "student / okulda öğrenen kişi —",
        "example": "Örnek: Eylül öğrenci."
      },
      {
        "term": "neşeli",
        "meaning": "cheerful / mutlu ve enerjik —",
        "example": "Örnek: Ali neşeli."
      },
      {
        "term": "sakin",
        "meaning": "calm / sessiz ve rahat —",
        "example": "Örnek: Duru sakin."
      },
      {
        "term": "genç",
        "meaning": "young / yaşı küçük veya az —",
        "example": "Örnek: Deniz genç."
      },
      {
        "term": "yaşında",
        "meaning": "years old / yaşı belirtir —",
        "example": "Örnek: Ece on yaşında."
      }
    ]
  },
  "a1-8": {
    "assessment": "Biçimlendirici görev kontrolü: (1) iki hobi/tercih anlaşılır biçimde bulunuyor, (2) en az bir tercih basit ve anlaşılır nedenle açıklanıyor, (3) bir kişi/gruba uygun etkinlik öneriliyor; ayrıca okuma yanıtında etkinlik saati bulunuyor. Küçük yazım/biçim hataları anlamı bozmadıkça başarısızlık sayılmaz. Yanlış/eksik yanıtta hedefli ipucu, metin dayanağı ve yeniden deneme verilir. Öz değerlendirme ayrı gösterilir; tek toplam puan veya bu kontrol resmî CEFR değerlendirmesi/yeterlik kararı değildir.",
    "can_do": [
      "Kısa bir etkinlik duyurusundan gün, saat ve katılım bilgisini bulabilirim.",
      "İki hobi veya boş zaman tercihini kısa cümlelerle söyleyebilirim.",
      "Bir tercihi ‘çünkü’ ile basitçe açıklayabilirim.",
      "Bir kişiye veya gruba hafta sonu etkinliği önerebilirim."
    ],
    "existing_data_alignment": "Curriculum: a1Units içindeki id a1-8, kesin başlık ‘Hobiler ve boş zaman’; amaç iki hobi/tercih, bir neden ve kişiye/gruba uygun boş zaman etkinliği önerisidir; hedef değiştirilmemiştir. Mevcut materyal: a1UnitMaterials[\"a1-8\"] — listeningText ‘Hafta sonu film izlemeyi ve yürüyüş yapmayı seviyorum. Yürüyüşü tercih ediyorum çünkü dışarıda olmak hoşuma gidiyor. Sana parkta yürüyüş yapmanı öneriyorum.’; readingText ‘Cumartesi parkta müzik ve kitap etkinliği var. Saat iki. Katılım ücretsiz; kitap okumayı sevenlere önerilir.’; speakingPrompt ve writingGuidance da aynı görev bileşenlerini destekler. Mevcut okuma kontrolü ID/verisi: a1UnitReadingChecks[\"a1-8\"] — ‘Etkinlik saat kaçta?’ / ‘Saat ikide.’ / çeldirici ‘Saat dokuzda.’ Yazma ölçütü ID/verisi: a1UnitWritingCriteria[\"a1-8\"] — 3 grup (hobi/etkinlik kelimeleri; sevme/tercih/isteme; çünkü/neden/bu yüzden/için), minimumGroups 3, minimumLength 25, minimumSentences 2. Süre ve etkinlikler yalnız bu ünite için tasarım önerisidir; pathway_scope sınırları gereği uygulama, kod, kalıcı veri toplama, canlı eşli etkileşim veya sertifika iddiası eklenmemiştir.",
    "flow": [
      "1. Hedef ve bağlam — 2 dk: Hafta sonu için arkadaşına/grubuna plan önerme sahnesini tanıt. Hedefleri ve ses yerine metinle ilerleme seçeneğini açıkla; gerçek kişisel bilgi paylaşmanın gerekmediğini belirt.",
      "2. Kelime — 4 dk: Sekiz kelimeyi kısa örnek ve anlamıyla göster. Öğrenci etkinlik görseli/ifadesini kelimeyle eşleştirir; görsellerin metin açıklaması da sunulur.",
      "3. Mikro-kalıp — 4 dk: Sevme, tercih+neden ve öneri kalıplarını birer örnekle tanıt. ‘Çünkü’ yalnız basit bir neden bağlamak için kullanılır; kapsamlı gramer anlatımı yapılmaz.",
      "4. Girdi metni — 4 dk: Duyuruyu sessizce oku veya mevcut listeningText üzerinden metin/TTS seçeneğiyle çalış. TTS’nin kayıt olmadığı açıkça belirtilir. Gün-saat-ücret ve öneri gerekçesini işaretle; yanlış yanıtta ilgili cümleye dön.",
      "5. Kontrollü pratik — 6 dk: İki kısa etkileşimli etkinliği sırayla tamamla: tercih-neden eşleştirme ve uygun etkinlik önerisini seçme/tamamlama. Her cevapta açıklama ve yeniden deneme sun.",
      "6. Üretim — 6 dk: Örnek/hayali kişi veya öğrencinin seçtiği genel tercihlerle en az iki hobi/tercih, bir çünkü nedeni ve bir kişiye/gruba etkinlik önerisi içeren kısa metin ya da sözlü yanıt oluştur. Ses kaydı yoksa kayıt alınmış gibi işaretleme.",
      "7. Öz değerlendirme — 2 dk: ‘İki hobimi söyleyebiliyorum’, ‘Bir tercihimi çünkü ile açıklayabiliyorum’ ve ‘Etkinlik önerebiliyorum’ maddelerini ayrı ayrı değerlendir; öz değerlendirme tek başına başarı kanıtı değildir.",
      "8. Bitiriş — 1 dk: Tamamlanan okuma/pratik/üretim kanıtlarını ayrı göster, eksik beceri için ilgili örneğe geri dönme ve yeniden deneme olanağı ver. Toplam planlanan süre yaklaşık 29 dakikadır; hız baskısı uygulanmaz."
    ],
    "goal": "Öğrenci, kısa ve tanıdık hafta sonu bağlamında en az iki hobisini veya tercihini söyler, bir tercihini basit bir nedenle açıklar ve bir kişiye ya da gruba uygun etkinlik önerir.",
    "input_text": "Okuma duyurusu (A1, 52 kelime): ‘Cumartesi parkta müzik ve kitap etkinliği var. Etkinlik saat ikide başlıyor. Katılım ücretsiz. Kitap okumayı sevenler kitaplarını getirebilir. İstersen arkadaşınla gelebilirsin. Parkta kısa yürüyüş de yapabiliriz. Ben yürüyüşü tercih ediyorum çünkü dışarıda olmak güzel. Yağmur olursa kafede oturabiliriz. Pazar günü evde dinlenmek de iyi bir seçenek.’ Görev: Duyuruda etkinliğin gününü, saatini, ücretini ve önerilen kişileri bul; son iki cümledeki tercih ve alternatif planı fark et. Bu yazılı okuma örneğidir. Mevcut ünitede ayrıca bir dinleme metni vardır; ortamda kayıtlı ses varsayılmaz. İstenirse metin öğretmen/cihaz TTS’iyle sunulabilir, ancak TTS kayıt değildir ve her zaman metin alternatifi bulunur.",
    "lesson_id": "a1-8",
    "output_task": "Bir hafta sonu planı için en az iki hobi veya tercihi kısa cümlelerle yaz ya da söyle. Bunlardan birini ‘çünkü’ ile basitçe nedenlendir ve bir kişiye veya gruba uygun etkinlik öner. Örnek/hayali kişi ve genel tercihler kullanılabilir: ‘Film izlemeyi ve yürüyüş yapmayı seviyorum. Yürüyüşü tercih ediyorum çünkü dışarıda olmak güzel. Bence cumartesi parkta yürüyüş iyi. Arkadaşlarıma yürüyüş öneriyorum.’ Yazılı alternatif geçerli üretim kanıtıdır; ses kaydı alınmıyorsa sözlü kayıt varmış gibi gösterilmez.",
    "patterns": [
      "‘… seviyorum.’ — ‘Film izlemeyi seviyorum.’ Hobini söyle.",
      "‘… tercih ediyorum çünkü …’ — ‘Yürüyüşü tercih ediyorum çünkü açık havayı seviyorum.’ Bir tercih ve kısa neden ver.",
      "‘Bence … iyi/güzel. … öneriyorum.’ — ‘Bence parkta yürüyüş güzel. Sana yürüyüş öneriyorum.’ Bir etkinlik öner."
    ],
    "practices": [
      {
        "title": "Tercih ve neden eşleştirme (3 dk)",
        "prompt": "Cümleyi uygun nedenle eşleştir.",
        "options": [
          "Yürüyüşü tercih ediyorum çünkü dışarıda olmak güzel.",
          "Yürüyüşü tercih ediyorum çünkü evde kalmak güzel.",
          "Film izlemeyi tercih ediyorum çünkü yürümeyi seviyorum."
        ],
        "correctAnswer": "Yürüyüşü tercih ediyorum çünkü dışarıda olmak güzel.",
        "hint": "‘Çünkü’den sonraki bölüm nedeni açıklar. Tercih ile nedeni karşılaştır.",
        "feedback": "Doğru. Metinde ‘Yürüyüşü tercih ediyorum çünkü dışarıda olmak güzel’ deniyor. ‘Çünkü’ tercihin nedenini verir."
      },
      {
        "title": "Duyuruya uygun öneri (3 dk)",
        "prompt": "Duyuruya göre uygun etkinlik önerisini seç.",
        "options": [
          "Kitap etkinliği öneriyorum.",
          "Alışveriş etkinliği öneriyorum.",
          "Uyku etkinliği öneriyorum."
        ],
        "correctAnswer": "Kitap etkinliği öneriyorum.",
        "hint": "Duyuruda hangi etkinlikten ve kimlerden söz ediliyor?",
        "feedback": "Doğru. Duyuruda kitap okumayı sevenlerin etkinliğe katılabileceği yazıyor; öneri bu bilgiyle uyumlu."
      }
    ],
    "privacy_accessibility": [
      "Gerçek ad, kişisel tercih geçmişi veya başka mahrem bilgi vermek zorunlu değildir; genel, anonim ya da hayali örnek/karakter kullanılabilir. Ham üretim yanıtlarının saklandığı varsayılmaz.",
      "Sözlü üretim yalnızca gerçekten desteklenip izin verilmişse ses kanıtı diye kaydedilir; yazılı yanıt ayrı kanıt biçimi olarak sunulur. TTS cihaz tarafından üretiliyorsa kayıtlı insan sesi olarak adlandırılmaz.",
      "Tüm adımlar klavye ile tamamlanabilir; seçim, odak ve doğru/yanlış durumu metinle ve ekran okuyucuya uygun duyurulur. Renk tek başına anlam taşımaz.",
      "Zorunlu sürükle-bırak, süre baskısı veya animasyona bağlı başarı yoktur; reduced-motion tercihi gözetilir. Metin, varsa sesli girdinin eşdeğer alternatifi olarak sunulur.",
      "Görsel veya ikonla verilen etkinlik bilgisi metin açıklamasıyla desteklenir; Türkçe karakterler ve okunabilir kısa yönergeler korunur."
    ],
    "title": "Hobiler ve boş zaman",
    "vocabulary": [
      {
        "term": "film",
        "meaning": "movie / izlenen hikâye; ‘Hafta sonu film izliyorum.’",
        "example": "movie / izlenen hikâye; ‘Hafta sonu film izliyorum.’"
      },
      {
        "term": "müzik",
        "meaning": "music / şarkı ve ezgiler; ‘Müzik dinlemeyi seviyorum.’",
        "example": "music / şarkı ve ezgiler; ‘Müzik dinlemeyi seviyorum.’"
      },
      {
        "term": "spor",
        "meaning": "sport / hareketli oyun veya etkinlik; ‘Spor yapmayı seviyorum.’",
        "example": "sport / hareketli oyun veya etkinlik; ‘Spor yapmayı seviyorum.’"
      },
      {
        "term": "kitap",
        "meaning": "book / okunan metin; ‘Kitap okumayı seviyorum.’",
        "example": "book / okunan metin; ‘Kitap okumayı seviyorum.’"
      },
      {
        "term": "gezmek",
        "meaning": "to go out / yeni yerlerde dolaşmak; ‘Parkta gezmeyi seviyorum.’",
        "example": "to go out / yeni yerlerde dolaşmak; ‘Parkta gezmeyi seviyorum.’"
      },
      {
        "term": "yürüyüş",
        "meaning": "walk / yürüyerek yapılan etkinlik; ‘Yürüyüş yapmayı tercih ediyorum.’",
        "example": "walk / yürüyerek yapılan etkinlik; ‘Yürüyüş yapmayı tercih ediyorum.’"
      },
      {
        "term": "dinlenmek",
        "meaning": "to rest / sakin zaman geçirmek; ‘Pazar günü evde dinlenmek istiyorum.’",
        "example": "to rest / sakin zaman geçirmek; ‘Pazar günü evde dinlenmek istiyorum.’"
      },
      {
        "term": "etkinlik",
        "meaning": "event / birlikte yapılan planlı şey; ‘Park etkinliği saat ikide.’",
        "example": "event / birlikte yapılan planlı şey; ‘Park etkinliği saat ikide.’"
      }
    ]
  },
  "a1-9": {
    "assessment": "Biçimlendirici kontrol: haritada Merkez durağı başlangıç ve Kurs hedefini doğru belirleme; girdi metninden üç yönlendirmeyi doğru takip etme; üretimde üç ayrı kısa cümlede rotayı üç doğru yönlendirme/konum bilgisiyle açıklama. Anlamı ileten farklı ama geçerli ifadeler kabul edilir; küçük yazım hatası tek başına başarısızlık değildir. Yanlış yanıtta dayanaklı ipucu ve yeniden deneme sunulur. Öz değerlendirme ayrı gösterilir; tek quiz puanı veya bu ürün kontrolü resmî CEFR yeterlik kararı değildir.",
    "can_do": [
      "Ortak haritada Merkez durağını başlangıç, Kursu hedef olarak bulurum.",
      "Kısa yol tarifini okuyup üç yönlendirmeyi takip ederim.",
      "Merkez durağından Kursa giden rotayı üç kısa cümleyle anlatırım."
    ],
    "existing_data_alignment": "Kaynak: a1Units['a1-9'] — ‘Ulaşım ve yol tarifi’; hedef, ortak haritada Merkez durağından Kursa üç adımlı rota seçip anlatma olarak aynen korunmuştur. a1UnitMaterials['a1-9']: listeningText ‘Ortak haritada Merkez durağından başla. Düz git, ikinci sokaktan sağa dön, meydanın yanında sola dön. Kurs hedefin.’; readingText ‘Ortak harita: başlangıç Merkez durağı, hedef Kurs. Üç adım: düz git, ikinci sokaktan sağa dön, meydanın yanında sola dön.’; speakingPrompt Merkez durağından Kursa üç ayrı kısa cümle; writingGuidance Merkez başlangıcı, üç yönlendirme/konum ve Kurs hedefi. Bu tasarımdaki girdi metni yazılı okuma alternatifi olarak belirtilmiştir; mevcut materyal kayıtlı ses içerdiğini doğrulamaz. Mevcut reading check ID: a1UnitReadingChecks['a1-9'] — ‘Metro istasyonu nerenin yanında?’ doğru yanıt ‘Meydanın yanında.’ Mevcut writing criteria ID: a1UnitWritingCriteria['a1-9'] — 3 grup, minimumGroups 3, minimumLength 30, minimumSentences 3; gruplar Merkez durağı/başlangıç, yön ve ulaşım kelimeleri, Kurs/hedef bilgisidir. Bu ölçütler korunur; hedef yeniden tanımlanmaz.",
    "flow": [
      "1. Hedef ve bağlam (2 dk): Ortak haritayı aç; Merkez durağını başlangıç, Kursu hedef olarak göster. Amaç: bu ikisi arasında üç adımlı rota kurmak.",
      "2. Kelimeler (4 dk): Dokuz kelimeyi kısa tanım ve harita simgeleriyle tanıt. Öğrenci kelimeyi simgeyle eşleştirir; gerekli yerde örneği yeniden görür.",
      "3. Mikro-kalıplar (4 dk): ‘Düz git’, ‘sağa/sola dön’ ve ‘... yanında’ örneklerini rota üzerinde göster. Yönelme/ayrılma biçimlerini yalnız örnekte fark ettir; geniş ek anlatımı yapma.",
      "4. Girdi metni (4 dk): Rota metnini oku; haritada Merkez, meydan, metro istasyonu ve Kursu bul. Metin yazılı girdidir; kayıtlı ses varmış gibi sunulmaz.",
      "5. Kontrollü pratik (6 dk): İki etkileşimli harita görevi yap: yönlendirmeyi seçip haritada işaretle ve cümle boşluğunu tamamla. Her yanıtta doğru cevap, kısa dayanak ve yanlışta yeniden deneme verilir.",
      "6. Üretim (6 dk): Merkez durağından Kursa üç ayrı kısa yönerge yaz veya söyle; üç yönlendirme/konum bilgisini rotada sırayla kullan. İstenirse örnek rota kartını temel al.",
      "7. Öz değerlendirme (2 dk): ‘Başlangıç ve hedefi bulabiliyorum’, ‘üç yönü takip edebiliyorum’, ‘rotayı üç cümleyle anlatabiliyorum’ maddelerini işaretle; öz değerlendirme görev kanıtının yerine geçmez.",
      "8. Bitiriş (1 dk): Tamamlanan kanıtları ve tekrar edilebilecek adımı göster; doğru yön bulmayı kısa, olumlu geri bildirimle pekiştir. Toplam yaklaşık 29 dakika."
    ],
    "goal": "Ortak haritadaki Merkez durağı başlangıcından Kurs hedefine giden üç adımlı basit bir rotayı seçer ve anlatır.",
    "input_text": "Ortak haritada başlangıç Merkez durağıdır. Buradan düz git. İkinci sokaktan sağa dön. Meydanın yanında sola dön. Metro istasyonu meydanın yanındadır. Kurs hedefin bu yolun sonundadır. Otobüs durağı da Merkez durağının karşısındadır. Haritada önce başlangıcı bul, sonra üç yönlendirmeyi sırayla takip et ve Kursu işaretle. Bu kısa yazılı rota, başlangıç, yönler ve hedef bilgisini bulup haritada yolu takip etme görevi içindir. Mevcut kaynakta kayıtlı ses belirtilmemiştir; bu metin yazılı alternatiftir.",
    "lesson_id": "a1-9",
    "output_task": "Ortak haritada Merkez durağını başlangıç, Kursu hedef al. Rotayı üç ayrı kısa cümlede, üç doğru yönlendirme veya konum bilgisiyle anlat ya da yaz; örneğin: ‘Merkez durağından başla. Düz git ve ikinci sokaktan sağa dön. Meydanın yanında sola dön; Kurs hedefin.’ İstersen örnek/hayali rota kartı kullan; gerçek adres veya kişisel konum verme.",
    "patterns": [
      "Düz git. — Bir yönde ilerle.",
      "[Yer] yanında. / [Yer] [yerin] yanında. — Yerlerin konumunu söyle: Metro istasyonu meydanın yanında.",
      "[Yer]den [yere] git: Merkez durağından Kursa git. — Başlangıç ve hedefi belirt."
    ],
    "practices": [
      {
        "title": "Haritada yönü takip et",
        "prompt": "Merkez durağından başlayıp yönergeye göre sonraki konumu seç.",
        "options": [
          "İkinci sokak kavşağı; sağa dön.",
          "Birinci sokak; sola dön.",
          "Meydanda düz git."
        ],
        "correctAnswer": "İkinci sokak kavşağı; sağa dön.",
        "hint": "‘İkinci sokak’ ve dönüş yönünü metinde bul.",
        "feedback": "Doğru. Metinde ‘ikinci sokaktan sağa dön’ deniyor; ikinci sokak kavşağında sağa dönülür."
      },
      {
        "title": "Konum ve rota cümlesi",
        "prompt": "Cümleyi tamamla ve başlangıç ile hedefi seç: ‘Metro istasyonu ___’; rota nereden nereye?",
        "options": [
          "Metro istasyonu meydanın yanında; başlangıç Merkez durağı, hedef Kurs.",
          "Metro istasyonu meydanın karşısında; başlangıç Kurs, hedef Merkez durağı.",
          "Metro istasyonu parkın içinde; başlangıç Meydan, hedef Durak."
        ],
        "correctAnswer": "Metro istasyonu meydanın yanında; başlangıç Merkez durağı, hedef Kurs.",
        "hint": "Metinde metro istasyonunun yerini ve rotanın başladığı yeri ara.",
        "feedback": "Doğru. Metro istasyonu meydanın yanında; rota Merkez durağından Kursa gider."
      },
      {
        "title": "Üç adımı sırala",
        "prompt": "Üç yön kartını rotadaki sıraya koy.",
        "options": [
          "Düz git → ikinci sokaktan sağa dön → meydanın yanında sola dön.",
          "Sola dön → düz git → ilk sokaktan sağa dön.",
          "İkinci sokaktan sola dön → meydanda düz git → sağa dön."
        ],
        "correctAnswer": "Düz git → ikinci sokaktan sağa dön → meydanın yanında sola dön.",
        "hint": "İlk olarak Merkez durağından hangi yönde ilerlediğini bul.",
        "feedback": "Doğru. Metindeki sıra ‘düz git’, ‘ikinci sokaktan sağa dön’, ‘meydanın yanında sola dön’ şeklindedir."
      }
    ],
    "privacy_accessibility": [
      "Gerçek adres, seyahat güzergâhı veya güncel konum paylaşımı isteme; yalnız ortak örnek harita kullan.",
      "Kişisel yanıt gerektirmeyen harita görevi sun; gerekiyorsa hayali/örnek rota kullan.",
      "Metin görünür ve kullanılabilir yazılı alternatiftir; kaynakta ses kaydı doğrulanmadığından kayıt veya ses dinleme iddiası kurma.",
      "Tüm görevler klavyeyle tamamlanabilir; sürükle-bırak zorunlu değildir ve harita bilgisi metinle de açıklanır.",
      "Doğru/yanlış geri bildirimi renk dışında metinle duyurulur; odak sırası ve ekran okuyucu etiketleri anlaşılır olmalıdır.",
      "Zaman baskısı ve hareket zorunluluğu yoktur; reduced-motion tercihi korunur.",
      "Yanıt metninin kalıcı saklandığı varsayılmaz; ham rota yanıtı toplama veya telemetri bu tasarımın parçası değildir."
    ],
    "title": "Ulaşım ve yol tarifi",
    "vocabulary": [
      {
        "term": "durak",
        "meaning": "bus stop; ulaşım aracının bekleme yeri.",
        "example": "Örnek: Merkez durağı burada."
      },
      {
        "term": "otobüs",
        "meaning": "bus; şehir içinde yolcu taşıyan araç.",
        "example": "Örnek: Otobüs durağa geliyor."
      },
      {
        "term": "metro",
        "meaning": "metro; şehir içi tren.",
        "example": "Örnek: Metro istasyonu meydanın yanında."
      },
      {
        "term": "meydan",
        "meaning": "square; şehirde açık ortak alan.",
        "example": "Örnek: Meydan burada."
      },
      {
        "term": "düz",
        "meaning": "straight; aynı yönde ilerleme.",
        "example": "Örnek: Düz git."
      },
      {
        "term": "sağ",
        "meaning": "right; sağ taraf.",
        "example": "Örnek: Sağa dön."
      },
      {
        "term": "sol",
        "meaning": "left; sol taraf.",
        "example": "Örnek: Sola dön."
      },
      {
        "term": "başlangıç",
        "meaning": "start; rotanın başladığı yer.",
        "example": "Örnek: Başlangıç Merkez durağı."
      },
      {
        "term": "hedef",
        "meaning": "destination; gidilecek yer.",
        "example": "Örnek: Hedef Kurs."
      }
    ]
  },
  "a1-10": {
    "assessment": "Biçimlendirici kontrol: (1) girdi/okuma kontrolünde ilaçtan önce doktora danışma bilgisini doğru bulma, (2) pratiklerde doğru yanıt ve tekrar olanağı, (3) üretimde üç ayrı cümlede sırasıyla belirti, vücut bölümü ve temel ihtiyacın anlaşılır ve nazik biçimde bulunması. Mevcut yazma ölçütü 3 içerik grubunu, en az 25 karakteri, en az 3 cümleyi ve grupların ayrı cümlelerde olmasını ister. Anlamı bozmayan küçük biçim/yazım farkı başarısızlık sayılmaz; otomatik kontrol dil yeterliği hükmü değildir. Öz değerlendirme ayrı yansıtma kanıtıdır, nesnel üretim kanıtının yerine geçmez; bu ürün kontrolü resmî CEFR puanı veya sertifika değildir.",
    "can_do": [
      "Kısa sağlık notunda belirti, vücut bölümü ve ihtiyacı bulabilirim.",
      "Bir belirtimi ve hangi vücut bölümümle ilgili olduğunu üç ayrı basit cümleyle anlatabilirim.",
      "Temel ihtiyacımı nazikçe söyleyebilir ve ilaçtan önce doktora danışma uyarısını anlayabilirim."
    ],
    "existing_data_alignment": "Curriculum kimliği a1-10; kesin ünite adı ‘Sağlık ve ihtiyaçlar’. Hedef aynen korunmuştur: ‘Belirtisini, vücut bölümünü ve temel sağlık ihtiyacını üç ayrı, basit ve nazik cümlede ifade eder.’ Mevcut materyal ID: a1UnitMaterials[\"a1-10\"] — listeningText: ‘Merhaba. Birinci cümlem: Başım ağrıyor. İkinci cümlem: Başımın ağrısı var. Üçüncü cümlem: Biraz dinlenmek istiyorum. Eczaneye gidebilir miyim?’; readingText: ‘Sağlık notu: Belirti: ağrı. Vücut bölümü: baş. İhtiyaç: dinlenmek ve doktora danışmak. İlaçtan önce doktorunuza danışın.’; speakingPrompt ve writingGuidance da üç ayrı cümlede belirti/vücut bölümü/ihtiyaç hedefini belirtir. Reading check ID: a1UnitReadingChecks[\"a1-10\"] — soru ‘İlaçtan önce ne yapılmalı?’, cevap ‘Doktora danışılmalı.’, çeldirici ‘Eczacıya danışılmalı.’ Writing criteria ID: a1UnitWritingCriteria[\"a1-10\"] — üç grup (belirti; vücut bölümü; temel ihtiyaç), minimumGroups 3, minimumLength 25, minimumSentences 3, requireDistinctGroupSentences true. Tasarım bu hedef ve mevcut kontrol verilerini değiştirmez; yeni girdi yalnızca aynı A1 bağlamını destekleyen öğretim örneğidir.",
    "flow": [
      "1 dk — Hedef ve bağlam: Eczanede kısa, nazik bir konuşma senaryosu sun. Hedefleri ve TTS varsa bunun kayıtlı insan sesi değil cihaz seslendirmesi olduğunu; metin alternatifi bulunduğunu açıkla.",
      "4 dk — Kelime: Sekiz kelimeyi küçük gruplarla tanıt; görsel varsa metin etiketi ekle. Öğrenci kelimeyi anlamıyla eşleştirip örneği okur.",
      "3 dk — Mikro-kalıp: Belirti, vücut bölümü ve ihtiyaç işlevlerini üç kısa örnekle fark ettir; kapsamlı ağrı/sağlık grameri öğretme.",
      "4 dk — Girdi metni: Diyaloğu TTS ile dinleme seçeneği ve daima görünür transkriptle sun; öğrenciden belirtiyi, vücut bölümünü ve eczacının önerisini bulmasını iste.",
      "6 dk — Kontrollü pratik: İki etkileşimli eşleştirme/tamamlama görevini yap; her yanıttan sonra açıklama ve yeniden deneme ver.",
      "5 dk — Üretim: Öğrenci hayali bir karakter kartı veya örnek durumla üç ayrı cümle yazar ya da sözlü söyler; gerçek belirti paylaşması gerekmez.",
      "2 dk — Öz değerlendirme: ‘Belirtiyi, vücut bölümünü ve ihtiyacı üç cümlede söyleyebilirim’ ifadelerini ayrı ayrı işaretlesin; bu öz değerlendirme üretim kanıtının yerine geçmez.",
      "1 dk — Bitiş: Tamamlanan kanıtları beceri bazında göster; eksik bölüm için hedefli tekrar öner. Toplam yaklaşık 26 dakika; hız baskısı yoktur."
    ],
    "goal": "Öğrenci, basit bir sağlık bağlamında belirtisini, vücut bölümünü ve temel ihtiyacını üç ayrı, anlaşılır ve nazik cümlede ifade eder; kısa sağlık notundaki belirti, vücut bölümü ve güvenli ihtiyaç bilgisini anlar.",
    "input_text": "Aşağıdaki kısa yazılı örnek, eczanede nazikçe yardım isteme ve sağlık notundaki güvenlik bilgisini anlama görevine hazırlanmak içindir. Mevcut müfredatta bu ünite için bir TTS dinleme metni ve yazılı okuma notu vardır; kayıtlı ses olduğu varsayılmaz. TTS kullanılamazsa bu transkript/yazılı alternatifle ilerle.\n\nEce: Merhaba. Başım ağrıyor.\nEczacı: Geçmiş olsun. Başınız mı ağrıyor?\nEce: Evet, başım ağrıyor. Biraz dinlenmek istiyorum.\nEczacı: İlaçtan önce doktora danışın.\nEce: Teşekkür ederim. Doktora danışacağım.",
    "lesson_id": "a1-10",
    "output_task": "Hayali bir kişi veya verilen örnek karakteri kullanarak doktora/eczacıya yönelik üç ayrı kısa cümle yaz ya da söyle: 1) belirti (ör. ‘Öksürüyorum.’), 2) vücut bölümü (ör. ‘Boğazım ağrıyor.’), 3) temel ihtiyaç (ör. ‘Su istiyorum.’ veya ‘Doktora danışmam gerekiyor.’). Her grup ayrı cümlede yer almalı; en az üç cümle ve 25 karakterlik mevcut yazma ölçütü hedeflenir. Öğrenciden gerçek sağlık bilgisi istenmez.",
    "patterns": [
      "Belirti: ‘Başım ağrıyor.’ / ‘Öksürüyorum.’",
      "Vücut bölümü: ‘Başım ağrıyor.’ / ‘Midem ağrıyor.’",
      "İhtiyaç: ‘Biraz dinlenmek istiyorum.’ / ‘Doktora danışmam gerekiyor.’"
    ],
    "practices": [
      {
        "title": "İfade-anlam eşleştirme",
        "prompt": "İfadeleri anlamlarıyla eşleştir.",
        "options": [
          "Belirti: baş ağrısı; ihtiyaç: dinlenmek; uyarı: doktora danışmak.",
          "Belirti: el ağrısı; ihtiyaç: alışveriş; uyarı: hemen ilaç almak.",
          "Belirti: ateş; ihtiyaç: spor yapmak; uyarı: eczaneye gitmek."
        ],
        "correctAnswer": "Belirti: baş ağrısı; ihtiyaç: dinlenmek; uyarı: doktora danışmak.",
        "hint": "Her ifadenin ne anlattığına bak: belirti, istek ya da öneri.",
        "feedback": "Doğru. ‘Başım ağrıyor’ belirtiyi, ‘dinlenmek istiyorum’ ihtiyacı, ‘doktora danışın’ öneriyi anlatıyor."
      },
      {
        "title": "Diyalog boşluğu",
        "prompt": "Diyalogdaki boşlukları tamamla.",
        "options": [
          "ağrıyor / dinlenmek / doktora",
          "dinlenmek / ağrıyor / eczacıya",
          "doktor / ağrı / ilaç"
        ],
        "correctAnswer": "ağrıyor / dinlenmek / doktora",
        "hint": "Baş ağrısını ve Ece’nin yapmak istediği şeyi düşün. Son cümlede ilaçtan önce ne yapılması öneriliyor?",
        "feedback": "Doğru. Diyalogda Ece ‘Başım ağrıyor’ diyor ve dinlenmek istiyor. Eczacı, ilaçtan önce doktora danışmasını söylüyor."
      },
      {
        "title": "Mevcut reading check",
        "prompt": "Sağlık notuna göre ilaçtan önce ne yapılmalı?",
        "options": [
          "Doktora danışılmalı.",
          "Eczacıya danışılmalı.",
          "İlaç hemen alınmalı."
        ],
        "correctAnswer": "Doktora danışılmalı.",
        "hint": "Notun son cümlesindeki uyarıya bak.",
        "feedback": "Doğru. Sağlık notunda ilaçtan önce doktora danışılması gerektiği yazıyor."
      }
    ],
    "privacy_accessibility": [
      "Öğrenci gerçek belirti, sağlık geçmişi, ilaç kullanımı veya kimlik bilgisi paylaşmaya zorlanmaz; hayali karakter/örnek yanıt ve pas geçme seçeneği sunulur.",
      "TTS cihaz tarafından üretiliyorsa kayıtlı ses diye adlandırılmaz; tam transkript/yazılı alternatif her zaman erişilebilir tutulur.",
      "Tüm etkinlikler klavye ile yapılabilir; doğru/yanlış ve ipucu metinle bildirilir, yalnız renge dayanılmaz.",
      "Görsel kullanılırsa anlamı metinle de ver; küçük ekranda okunabilirlik ve ekran okuyucu etiketleri sağla; reduced-motion tercihini gözet.",
      "Öğrenci üretimini kalıcı saklama, telemetriye veya sunucuya gönderme varsayılmaz; bu tasarım içerik ve biçimlendirici geri bildirim kapsamındadır."
    ],
    "title": "Sağlık ve ihtiyaçlar",
    "vocabulary": [
      {
        "term": "baş",
        "meaning": "head / baş; ‘Başım ağrıyor.’",
        "example": "head / baş; ‘Başım ağrıyor.’"
      },
      {
        "term": "el",
        "meaning": "hand / el; ‘Elim ağrıyor.’",
        "example": "hand / el; ‘Elim ağrıyor.’"
      },
      {
        "term": "mide",
        "meaning": "stomach / mide; ‘Mideme ağrı var.’",
        "example": "stomach / mide; ‘Mideme ağrı var.’"
      },
      {
        "term": "ağrı",
        "meaning": "pain / ağrı; ‘Biraz ağrım var.’",
        "example": "pain / ağrı; ‘Biraz ağrım var.’"
      },
      {
        "term": "ilaç",
        "meaning": "medicine / ilaç; ‘İlaçtan önce doktora danış.’",
        "example": "medicine / ilaç; ‘İlaçtan önce doktora danış.’"
      },
      {
        "term": "eczane",
        "meaning": "pharmacy / eczane; ‘Eczane nerede?’",
        "example": "pharmacy / eczane; ‘Eczane nerede?’"
      },
      {
        "term": "doktor",
        "meaning": "doctor / doktor; ‘Doktora danışmak istiyorum.’",
        "example": "doctor / doktor; ‘Doktora danışmak istiyorum.’"
      },
      {
        "term": "dinlenmek",
        "meaning": "to rest / dinlenmek; ‘Biraz dinlenmek istiyorum.’",
        "example": "to rest / dinlenmek; ‘Biraz dinlenmek istiyorum.’"
      }
    ]
  },
  "a1-11": {
    "assessment": "Biçimlendirici kontrol listesi: tam dört kısa cümle; cümlelerde geçmişte yapılan eylemler; en az bir zaman/sıra ifadesi; eylemler anlaşılır sırada. Mevcut yazma ölçütüyle uyumlu asgari kontrol: en az 35 karakter ve dört cümle; gruplar (1) dün/geçen/önceki/geçmiş zaman ifadesi, (2) sonra/önce/akşam/sabah/daha sonra gibi sıra-zaman ifadesi, (3) gittim/yaptım/okudum/ziyaret/döndüm/yedim/izledim gibi geçmiş eylem ifadesi. Otomatik eşleşme yalnız biçim/kapsam ön kontrolüdür; anlaşılır farklı ifadeler küçük biçim farkı nedeniyle reddedilmemeli, resmi yeterlik kararı veya sertifika iddiası sunulmamalıdır. Okuma sorusu yanıtı: anlatıcı kitap okudu ve akşam eve döndü.",
    "can_do": [
      "Dün ve geçen hafta gibi temel zaman ifadelerini tanır.",
      "Kısa bir geçmiş anlatısında ana eylemleri bulur.",
      "Bir etkinlik hakkında dört kısa geçmiş zaman cümlesi kurar ve en az bir zaman/sıra ifadesiyle sıralar."
    ],
    "existing_data_alignment": "Kimlik ve başlık a1Curriculum.ts kaydıyla eşleşir: id a1-11, ‘Geçmiş deneyimler’; hedef tam dört kısa ve sıralı geçmiş zaman cümlesidir. Materyal ID a1UnitMaterials[\"a1-11\"]: listeningText dört cümlelik ‘Dün sabah yürüyüş yaptım…’ anlatısı; readingText dört cümlelik ‘Geçen pazar parka gittim…’ hafta sonu notu; speakingPrompt ve writingGuidance dört cümle ve zaman/sıra ifadesi ölçütünü taşır. Reading check ID a1UnitReadingChecks[\"a1-11\"]: ‘Anlatıcı geçen pazar ne yaptı?’ Doğru yanıt ‘Kitap okudu ve akşam eve döndü.’ Writing criteria ID a1UnitWritingCriteria[\"a1-11\"]: üç içerik grubu, minimumGroups 3, minimumLength 35, minimumSentences 4. Curriculum hedefi değiştirilmemiştir.",
    "flow": [
      "1 dk — Hedef ve bağlam: Bugünkü görev, örnek bir kişinin dününü dört kısa cümleyle anlatmasıdır. Gerçek deneyim paylaşımı gerekmediğini, hayali bir kişi kullanılabileceğini açıkla.",
      "4 dk — Kelime: sekiz zaman ve eylem maddesini örnekleriyle göster; öğrenciden zaman ifadelerini ve eylemleri eşleştirmesini iste.",
      "3 dk — Mikro-kalıp: üç kısa kalıbı örnek cümlelerde fark ettir; kapsamlı geçmiş zaman çekim tablosuna girmeden -DI biçimlerini örneklerde göster.",
      "5 dk — Girdi metni: dört cümlelik örneği okut veya varsa TTS ile dinlet. Yazılı metni her zaman erişilebilir tut; ana eylemleri sırala.",
      "6 dk — Kontrollü pratik: iki kısa etkileşimli etkinlikte boşluk doldurma, sıralama veya seçenek seçme yaptır; her yanıttan sonra açıklama ve yeniden deneme ver.",
      "6 dk — Üretim: öğrenci kendi seçtiği ya da hayali bir kişinin dünü hakkında tam dört kısa geçmiş zaman cümlesi yazar veya sözlü anlatır; en az bir zaman/sıra ifadesi ekler.",
      "2 dk — Öz değerlendirme: öğrenci dört cümle, geçmiş eylemler ve en az bir zaman/sıra ifadesi kontrol listesini işaretler; bu öz beyan tek başına başarı kanıtı sayılmaz.",
      "1 dk — Bitiş: tamamlanan kanıtları ayrı ayrı özetle, eksik ölçüt için ilgili adıma dönüş ve tekrar fırsatı sun. Toplam yaklaşık 28 dakika; hız sınırı yoktur."
    ],
    "goal": "Dün veya yakın geçmişte yaptığı etkinlikleri A1 düzeyinde tam dört kısa, sıralı geçmiş zaman cümlesiyle anlatmak; en az bir zaman ya da sıra ifadesi kullanmak.",
    "input_text": "Örnek: Dün sabah yürüyüş yaptım. Sonra arkadaşımı ziyaret ettim. Akşam evde yemek yedim. Daha sonra kitap okudum.\nGörev: Metinde dört geçmiş eylemi bul; hangisinin önce, hangisinin sonra olduğunu belirle. Bu yazılı örnek, mevcut dinleme materyalinin transkript alternatifi olarak da kullanılabilir. Sistem TTS sunarsa bunun cihazın ürettiği ses olduğunu belirtmeli; kayıtlı insan sesi gibi göstermemelidir.",
    "lesson_id": "a1-11",
    "output_task": "Dün veya seçtiğin yakın bir zamanda yapılan bir etkinliği tam dört kısa geçmiş zaman cümlesiyle anlat. En az bir zaman ya da sıra ifadesi kullan. Kendi deneyimin yerine hayali bir kişi ve örnek olay seçebilirsin. Yazılı üretim alternatifi: dört cümlelik kısa günlük notu; sözlü üretim seçilirse kayıt alınmadığı durumda bunun kaydedildiğini iddia etme.",
    "patterns": [
      "Dün + eylem geçmiş biçimi: Dün yürüyüş yaptım.",
      "Önce …, sonra …: Önce parka gittim, sonra kitap okudum.",
      "Geçen hafta + eylem geçmiş biçimi: Geçen hafta arkadaşımı ziyaret ettim."
    ],
    "practices": [
      {
        "title": "Zaman ve eylem eşleştirme",
        "prompt": "Cümlelerdeki zaman ve sıra ifadelerini seç.",
        "options": [
          "Dün sabah; sonra; akşam; daha sonra.",
          "Yarın sabah; önce; öğlen; geçen hafta.",
          "Gece; yarın; önce; sabah."
        ],
        "correctAnswer": "Dün sabah; sonra; akşam; daha sonra.",
        "hint": "Eylemlerin ne zaman olduğunu ve hangisinin önce geldiğini düşün.",
        "feedback": "Doğru. “Dün” ve “akşam” zamanı, “sonra” ve “daha sonra” sıralamayı gösterir."
      },
      {
        "title": "Dört eylemi sıraya koy",
        "prompt": "Okuma metnindeki dört eylemi oluş sırasına koy.",
        "options": [
          "Parka gitti → kitap okudu → arkadaşını ziyaret etti → akşam eve döndü.",
          "Arkadaşını ziyaret etti → parka gitti → eve döndü → kitap okudu.",
          "Kitap okudu → eve döndü → parka gitti → arkadaşını ziyaret etti."
        ],
        "correctAnswer": "Parka gitti → kitap okudu → arkadaşını ziyaret etti → akşam eve döndü.",
        "hint": "Metindeki “sonra” sözcüğüne ve günün hangi zamanından söz edildiğine dikkat et.",
        "feedback": "Doğru sıra: Parka gitti, kitap okudu, arkadaşını ziyaret etti, akşam eve döndü. Metindeki “sonra” ve “akşam” ifadeleri sırayı gösterir."
      }
    ],
    "privacy_accessibility": [
      "Gerçek geçmiş deneyim, kişi adı, yer veya başka mahrem bilgi istenmez; öğrenci hayali kişi/olay seçebilir ya da hazır örnek üzerinden ilerleyebilir.",
      "Ses kullanılamadığında metin alternatifiyle tüm adımlar tamamlanabilir. TTS varsa sentetik/cihaz üretimi olarak etiketlenir; kayıtlı ses iddiası yapılmaz.",
      "Tüm seçim ve yanıtlar klavyeyle kullanılabilir; odak sırası anlaşılır, doğru/yanlış geri bildirimi metinle belirtilir ve renk tek başına anlam taşımaz.",
      "Süre öneridir, zaman baskısı yoktur; zorunlu sürükle-bırak veya animasyon bulunmaz, hareket azaltma tercihine saygı gösterilir.",
      "Üretim yanıtlarının saklanması veya sunucuya gönderilmesi varsayılmaz; otomatik kontrolün kapsam sınırı açıkça belirtilir."
    ],
    "title": "Geçmiş deneyimler: Dün ne yaptım?",
    "vocabulary": [
      {
        "term": "dün",
        "meaning": "yesterday / önceki gün — Dün parkta yürüdüm.",
        "example": "yesterday / önceki gün — Dün parkta yürüdüm."
      },
      {
        "term": "geçen hafta",
        "meaning": "last week / önceki hafta — Geçen hafta kitap okudum.",
        "example": "last week / önceki hafta — Geçen hafta kitap okudum."
      },
      {
        "term": "önce",
        "meaning": "before / ilk olarak — Önce kahvaltı yaptım.",
        "example": "before / ilk olarak — Önce kahvaltı yaptım."
      },
      {
        "term": "sonra",
        "meaning": "then / ardından — Sonra parka gittim.",
        "example": "then / ardından — Sonra parka gittim."
      },
      {
        "term": "daha sonra",
        "meaning": "later / daha sonraki zamanda — Daha sonra eve döndüm.",
        "example": "later / daha sonraki zamanda — Daha sonra eve döndüm."
      },
      {
        "term": "ziyaret etmek",
        "meaning": "to visit / birini görmeye gitmek — Arkadaşımı ziyaret ettim.",
        "example": "to visit / birini görmeye gitmek — Arkadaşımı ziyaret ettim."
      },
      {
        "term": "gitmek",
        "meaning": "to go / bir yere gitmek — Dün parka gittim.",
        "example": "to go / bir yere gitmek — Dün parka gittim."
      },
      {
        "term": "okumak",
        "meaning": "to read / kitap veya yazı okumak — Akşam kitap okudum.",
        "example": "to read / kitap veya yazı okumak — Akşam kitap okudum."
      }
    ]
  },
  "a1-12": {
    "assessment": "Biçimlendirici kontrol: (1) dinleme/okuma girdisindeki dört bölümden en az üçünün ana bilgisi doğru anlaşılır; (2) üretimde dört zorunlu başlığın her birinde en az bir anlaşılır cümle bulunur; (3) rutin, geçmiş ve gelecek anlamları zaman ifadeleriyle tutarlıdır; (4) öğrenci öz değerlendirmede güçlü ve tekrar etmek istediği bölümü seçer. Küçük yazım hatası anlamı bozmadıkça başarısızlık sayılmaz. Yanlış yanıtta ilgili metin ipucu, kısa açıklama ve yeniden deneme sunulur. Öz değerlendirme tek başına kanıt değildir; bu ürün kontrolü resmî CEFR değerlendirmesi veya sertifika değildir.",
    "can_do": [
      "Kısa bir hayat dosyasından kişisel bilgi, rutin, geçmiş ve gelecek planı bölümlerini ayırt eder.",
      "Dört başlık altında her biri için en az bir kısa cümle yazar veya sözlü olarak sunar.",
      "Rutin, geçmiş ve gelecek ifadelerini bağlama uygun kullanır; gerçek kişisel bilgi yerine hayali profil seçebilir."
    ],
    "existing_data_alignment": "Kimlik a1-12; kesin müfredat başlığı ‘A1 final projesi’, tema ‘Türkçe hayat dosyası’, hedef dört bölümlü gerçek hayat dosyasında kişisel bilgi, rutin, geçmiş ve gelecek planını birleştirmektir. Mevcut materyal: a1UnitMaterials[\"a1-12\"] (listeningText, readingText, speakingPrompt, writingGuidance); ders girdisi bu dört bölümlü Ada örneğini temel alır. Mevcut okuma kontrolü ID: a1UnitReadingChecks[\"a1-12\"] — ‘Ada yarın ne yapacak?’; doğru yanıt ‘Arkadaşını ziyaret edecek.’ Mevcut yazma ölçütleri ID: a1UnitWritingCriteria[\"a1-12\"] — dört içerik grubu, minimumGroups 4, minimumLength 45, minimumSentences 4, requireDistinctGroupSentences true. Müfredat hedefi ve ölçütleri değiştirilmemiştir; etkinlik tasarımı mevcut veriyi öğretim basamaklarına dönüştürür.",
    "flow": [
      "1. Hedef ve bağlam (2 dk): Ada’nın dört bölümlü hayat dosyasını tanıt; bu derste kişisel bilgilerin paylaşılmasının gerekmediğini, hayali profil seçilebildiğini ve metin/TTS seçeneklerini açıkla.",
      "2. Kelime (4 dk): Dokuz kelimeyi kısa örneklerle sun. Öğrenci kelimeyi anlamıyla eşleştirir; önce anlamı hatırlatan ipucu, sonra yeniden deneme ver.",
      "3. Mikro-kalıp (4 dk): Rutin, geçmiş ve gelecek örneklerini zaman sözcüğüyle eşleştir. Yalnız üç kalıbı modelle; kapsamlı zaman/gramer anlatımı yapma.",
      "4. Girdi metni (4 dk): Ada metnini yazılı olarak oku veya varsa TTS ile dinle ve transkripti incele. Dört bölümün başlığını ve her bölümden ana bilgiyi belirle.",
      "5. Kontrollü pratik (5 dk): İki kısa etkileşimli alıştırmayı tamamla: dört bölümü eşleştirme ve zaman ipucuna göre cümle seçme/tamamlama. Her yanıtta açıklama ve sınırsız yeniden deneme sun.",
      "6. Üretim (6 dk): Hayali Ada profili veya öğrencinin seçtiği anonim örnekle dört başlıklı hayat dosyası hazırla; her başlıkta en az bir ayrı cümle yaz veya sözlü sun. Yazılı alternatif açıkça yazılı üretim kanıtıdır.",
      "7. Öz değerlendirme ve bitiriş (3 dk): Dört bölümün her birini kontrol listesiyle gözden geçir; hangi bölümü rahatça yapabildiğini ve hangisini tekrar etmek istediğini seç. Eksik alan için örnek ve tekrar bağlantısı göster. Toplam: yaklaşık 28 dakika."
    ],
    "goal": "A1 boyunca öğrenilen dili dört kısa bölümde birleştir: kişisel bilgi, günlük rutin, geçmiş deneyim ve gelecek planı. Her bölümde en az bir anlaşılır cümle kur.",
    "input_text": "Dinleme/okuma örneği (A1): Kişisel bilgi: Benim adım Ada. Ankara’da yaşıyorum. Rutin: Her sabah işe giderim. Öğleden sonra Türkçe çalışırım. Geçmiş: Dün parka gittim ve kitap okudum. Gelecek planı: Yarın arkadaşımı ziyaret edeceğim. Akşam birlikte çay içeceğiz.\nGörev: Dört bölümü bul; Ada’nın rutininden, dün yaptığından ve yarınki planından birer bilgi seç. Bu örnek yazılı transkript/metin olarak her zaman sunulur. Seslendirme varsa cihaz TTS’idir; kayıtlı insan sesi değildir. TTS kullanılamazsa metni okuyarak devam et.",
    "lesson_id": "a1-12",
    "output_task": "Hayali bir kişi (örneğin Ada) veya anonim bir profil kullanarak dört başlıklı kısa Türkçe hayat dosyası hazırla: 1) Kişisel bilgi, 2) Rutin, 3) Dün ya da geçen hafta, 4) Yarın ya da gelecek hafta planı. Her başlıkta en az bir ayrı, anlaşılır cümle olsun. Rutin cümlesinde geniş zaman; geçmiş bölümünde geçmiş zaman; plan bölümünde gelecek zaman kullan. Yazı ölçütü: dört içerik grubu, en az 45 karakter ve en az dört cümle; gruplara ait cümleleri ayrı tut. Sözlü sunum seçeneği varsa kayıt alındığı iddia edilmez; yazılı alternatif açıkça belirtilir.",
    "patterns": [
      "Rutin: Her sabah + eylem geniş zaman. Örnek: Her sabah işe giderim.",
      "Geçmiş: Dün/geçen hafta + eylem geçmiş zaman. Örnek: Dün parka gittim.",
      "Gelecek planı: Yarın/gelecek hafta + eylem gelecek zaman. Örnek: Yarın arkadaşımı ziyaret edeceğim."
    ],
    "practices": [
      {
        "title": "Bölüm ve bilgi eşleştirme",
        "prompt": "Cümleleri uygun hayat dosyası başlığıyla eşleştir.",
        "options": [
          "Ankara’da yaşıyorum → kişisel bilgi; Her sabah işe giderim → rutin; Dün parka gittim → geçmiş; Yarın kitap okuyacağım → gelecek.",
          "Ankara’da yaşıyorum → gelecek; Her sabah işe giderim → geçmiş; Dün parka gittim → rutin; Yarın kitap okuyacağım → kişisel bilgi.",
          "Cümlelerin hepsi rutin bilgisidir."
        ],
        "correctAnswer": "Ankara’da yaşıyorum → kişisel bilgi; Her sabah işe giderim → rutin; Dün parka gittim → geçmiş; Yarın kitap okuyacağım → gelecek.",
        "hint": "Cümledeki kişi, zaman sözcüğü ve eyleme dikkat et.",
        "feedback": "Doğru. ‘Ankara’da yaşıyorum’ kişisel bilgi; ‘Her sabah’ rutin; ‘Dün’ geçmiş; ‘Yarın’ gelecek planını gösterir."
      },
      {
        "title": "Zaman ipucuna uygun cümle",
        "prompt": "Her zaman sözüne uygun cümle grubunu seç.",
        "options": [
          "Dün: parka gittim; Her gün: Türkçe çalışırım; Yarın: arkadaşımı ziyaret edeceğim.",
          "Dün: parka gideceğim; Her gün: çalıştım; Yarın: ziyaret ediyorum.",
          "Dün: çalışırım; Her gün: gideceğim; Yarın: gittim."
        ],
        "correctAnswer": "Dün: parka gittim; Her gün: Türkçe çalışırım; Yarın: arkadaşımı ziyaret edeceğim.",
        "hint": "‘Dün’, ‘her gün’ ve ‘yarın’ sözlerinin hangi zamanı anlattığını düşün.",
        "feedback": "Doğru. ‘Dün parka gittim’ geçmişi, ‘Her gün Türkçe çalışırım’ rutini, ‘Yarın arkadaşımı ziyaret edeceğim’ gelecek planını anlatır. Zaman sözleri cümlenin zamanını gösterir."
      }
    ],
    "privacy_accessibility": [
      "Gerçek ad, şehir, dil, iş, geçmiş deneyim veya plan paylaşmak zorunlu değildir; hazır hayali Ada profili, başka hayali kişi veya anonim örnek kullanılabilir.",
      "Öğrenci yanıtlarının kalıcı saklanacağı varsayılmaz; ham yazı/konuşma içeriği için bu tasarımda saklama veya telemetri önerilmez.",
      "TTS kullanılırsa cihazın metin seslendirmesi olarak etiketlenir; kayıtlı insan sesi olduğu söylenmez. Transkript her zaman metin alternatifi olarak sunulur.",
      "Bütün adımlar klavyeyle tamamlanabilir; doğru/yanlış geri bildirimi metinle duyurulur, renk tek başına kullanılmaz ve sürükle-bırak zorunlu değildir.",
      "Mobil ekranda okunabilir kısa bloklar kullan; hareket azaltma tercihini gözet. Zaman sınırı, hız baskısı veya tek denemelik kilit koyma."
    ],
    "title": "A1 final projesi: Türkçe hayat dosyası",
    "vocabulary": [
      {
        "term": "kişisel bilgi",
        "meaning": "personal information / kişi hakkında temel bilgi.",
        "example": "Örnek: Kişisel bilgi: Benim adım Ada."
      },
      {
        "term": "şehir",
        "meaning": "city / şehir.",
        "example": "Örnek: Ada Ankara’da yaşıyor."
      },
      {
        "term": "rutin",
        "meaning": "routine / düzenli yapılan işler.",
        "example": "Örnek: Her sabah işe giderim."
      },
      {
        "term": "her gün",
        "meaning": "every day / her gün.",
        "example": "Örnek: Her gün Türkçe çalışırım."
      },
      {
        "term": "dün",
        "meaning": "yesterday / bir gün önce.",
        "example": "Örnek: Dün parka gittim."
      },
      {
        "term": "geçen hafta",
        "meaning": "last week / önceki hafta.",
        "example": "Örnek: Geçen hafta kitap okudum."
      },
      {
        "term": "yarın",
        "meaning": "tomorrow / bugünden sonraki gün.",
        "example": "Örnek: Yarın arkadaşımı ziyaret edeceğim."
      },
      {
        "term": "plan",
        "meaning": "plan / yapılması düşünülen şey.",
        "example": "Örnek: Yarın için bir planım var."
      },
      {
        "term": "ziyaret etmek",
        "meaning": "to visit / birini görmeye gitmek.",
        "example": "Örnek: Arkadaşımı ziyaret edeceğim."
      }
    ]
  }
};

export const a1RemainingLessonIds = Object.keys(a1LessonDesigns);
export function getA1LessonDesign(id: string): A1LessonDesign | undefined { return a1LessonDesigns[id]; }
