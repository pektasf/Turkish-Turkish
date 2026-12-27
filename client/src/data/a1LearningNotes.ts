export type LearningNote = {
  id: string;
  title: string;
  level: "A1";
  minutes: number;
  summary: string;
  sections: { heading: string; paragraphs: string[]; examples?: string[] }[];
  practice: { prompt: string; options: string[]; answer: string; feedback: string };
  sources: { label: string; url: string; supports: string }[];
};

export const a1LearningNotes: LearningNote[] = [
  {
    id: "selamlasma", title: "Tanışma ve selamlaşma", level: "A1", minutes: 3,
    summary: "Merhaba deyin, adınızı söyleyin ve başka bir kişinin adını sorun.",
    sections: [
      { heading: "Selam verin", paragraphs: ["Bir kişiyle ilk kez tanışırken ‘Merhaba’ diyebilirsiniz. Günlük konuşmada ‘Selam’ da kullanılır.", "Adınızı söylemek için ‘Ben …’ veya ‘Benim adım …’ deyin."], examples: ["Merhaba. Benim adım Ece.", "Selam! Ben Ali."] },
      { heading: "Ad sorun ve vedalaşın", paragraphs: ["Başka bir kişinin adını öğrenmek için ‘Adınız ne?’ veya daha samimi biçimde ‘Adın ne?’ diye sorun. Tanışınca ‘Memnun oldum’ diyebilirsiniz. Ayrılırken ‘Hoşça kalın’ deyin."], examples: ["— Adınız ne? — Benim adım Can.", "— Memnun oldum. — Ben de memnun oldum."] },
    ],
    practice: { prompt: "Boşluğu tamamlayın: ‘Merhaba. Benim ___ Deniz.’", options: ["adım", "adın", "adı"], answer: "adım", feedback: "Doğru: Kendi adımızı söylerken ‘Benim adım Deniz’ deriz." },
    sources: [
      { label: "CEFR, Bölüm 5: İletişimsel dil yeterlikleri", url: "https://rm.coe.int/chapter-5-communicative-language-competences/1680a084c3", supports: "A1 düzeyinde tanışma, selamlaşma ve temel kişisel bilgi alışverişi işlevleri." },
      { label: "CEFR Companion Volume (2018)", url: "https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2018/1680787989", supports: "A1 etkileşiminde basit ifadelerle tanışma ve temel sorular sorma kapsamı." },
    ],
  },
  {
    id: "alfabe", title: "Türk alfabesi: 29 harf", level: "A1", minutes: 3,
    summary: "Türk alfabesindeki harfleri tanıyın ve Türkçeye özgü harflere dikkat edin.",
    sections: [
      { heading: "Harfleri tanıyın", paragraphs: ["Türk alfabesinde 29 harf vardır. Harflerin sırası şöyledir:"], examples: ["A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z", "Türkçede Q, W ve X harfleri alfabenin harfleri değildir."] },
      { heading: "Benzer harflere dikkat edin", paragraphs: ["I ve İ farklı harflerdir. O ve Ö de farklıdır. Bu harfleri doğru yazmak ve okumak önemlidir."], examples: ["I — ı (noktasız)", "İ — i (noktalı)", "O — o; Ö — ö"] },
    ],
    practice: { prompt: "Türk alfabesinde kaç harf vardır?", options: ["26", "29", "32"], answer: "29", feedback: "Doğru: Türk alfabesinde 29 harf vardır." },
    sources: [{ label: "Türk Dil Kurumu: Ses, harf ve alfabe", url: "https://tdk.gov.tr/icerik/yazim-kurallari/ses-harf-ve-alfabe/", supports: "Alfabenin 29 harfi, sırası ve Türk alfabesinde bulunmayan harfler." }],
  },
  {
    id: "cogul", title: "Çoğul eki: -lar / -ler", level: "A1", minutes: 4,
    summary: "Birden çok kişiyi veya şeyi anlatmak için çoğul ekini kullanın.",
    sections: [
      { heading: "Birden çok şey", paragraphs: ["Bir isim birden çok şeyi anlatıyorsa çoğul eki alır. Ek, kelimenin son ünlüsüne göre -lar veya -ler olur. Büyük ünlü uyumu çoğu Türkçe kelimede bu seçime yardım eder; istisnalar da vardır."], examples: ["kitap → kitaplar", "ev → evler", "çocuk → çocuklar", "göz → gözler"] },
      { heading: "Ünlüleri dinleyin", paragraphs: ["Son ünlü a, ı, o veya u ise çoğu zaman -lar gelir. Son ünlü e, i, ö veya ü ise çoğu zaman -ler gelir."], examples: ["araba → arabalar", "okul → okullar", "çiçek → çiçekler", "üzüm → üzümler"] },
    ],
    practice: { prompt: "‘Ev’ kelimesini çoğul yapın.", options: ["evlar", "evler", "evlerı"], answer: "evler", feedback: "Doğru: ‘Ev’in son ünlüsü e’dir. Bu yüzden -ler gelir: evler." },
    sources: [
      { label: "Türk Dil Kurumu: Büyük ünlü uyumu", url: "https://tdk.gov.tr/icerik/yazim-kurallari/buyuk-unlu-uyumu/", supports: "Ünlülerin sınıfları, uyum ilkesi ve kuralın istisnaları; notta bu yüzden ‘çoğu zaman’ denir." },
      { label: "DePaul University: Turkish vowel harmony (yüksek lisans tezi)", url: "https://via.library.depaul.edu/cgi/viewcontent.cgi?article=1128&context=csh_etd", supports: "Akademik arka plan: Türkçede ünlü uyumunun biçimbilimsel ek seçimindeki rolü. İleri teknik ayrıntılar A1 notuna taşınmamıştır." },
    ],
  },
  {
    id: "soru-eki", title: "Soru eki: mı, mi, mu, mü", level: "A1", minutes: 4,
    summary: "Evet-hayır sorusu sorun. Soru ekini ayrı yazın.",
    sections: [
      { heading: "Eki ayrı yazın", paragraphs: ["Evet veya hayır cevabı bekleyen sorularda mı/mi/mu/mü kullanılır. Soru eki ayrı yazılır. Hangi biçimin geleceği, önceki kelimenin son ünlüsüne bağlıdır."], examples: ["Öğrenci misin?", "Hazır mısın?", "Türk müsün?", "Yorgun musun?"] },
      { heading: "Kişi eki soru ekine gelir", paragraphs: ["‘Sen’ için kişi eki soru ekine bitişir: mi + sin → misin. Soru işareti cümlenin sonuna gelir."], examples: ["Sen öğrenci misin?", "Sen yorgun musun?"] },
    ],
    practice: { prompt: "Doğru yazımı seçin: ‘Sen Türk ___?’", options: ["müsün", "mısın", "mu sun"], answer: "müsün", feedback: "Doğru: ‘Türk’ kelimesinin son ünlüsü ü’dür. Soru eki ‘mü’, kişi eki ‘sün’ olur ve ‘müsün’ yazılır." },
    sources: [{ label: "Türk Dil Kurumu: Soru eki mı/mi/mu/mü’nün yazılışı", url: "https://tdk.gov.tr/icerik/yazim-kurallari/soru-eki-mi-mi-mu-munun-yazilisi/", supports: "Soru ekinin ayrı yazımı, son ünlüye göre biçimi ve kişi eklerinin yazımı." }],
  },
];

/** English guidance for learners; Turkish examples remain in the original lesson data. */
export const a1LearningNotesEnglish: Record<string, {
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
  practicePrompt: string;
  practiceFeedback: string;
  sourceSupports: string[];
}> = {
  selamlasma: {
    title: "Meeting and greeting",
    summary: "Say hello, introduce yourself, and ask another person’s name.",
    sections: [
      { heading: "Say hello", paragraphs: ["When you meet someone for the first time, you can say “Merhaba”. “Selam” is also common in everyday conversation.", "To introduce yourself, say “Ben …” or “Benim adım …”."] },
      { heading: "Ask a name and say goodbye", paragraphs: ["Ask “Adınız ne?” politely, or “Adın ne?” in a more informal conversation. After meeting someone, you can say “Memnun oldum”. When you leave, say “Hoşça kalın”."] },
    ],
    practicePrompt: "Complete the sentence: “Merhaba. Benim ___ Deniz.”",
    practiceFeedback: "That’s right. Use “Benim adım Deniz” to say your own name.",
    sourceSupports: ["A1 functions include meeting and greeting people and exchanging basic personal information.", "A1 interaction includes introducing yourself with simple phrases and asking basic questions."],
  },
  alfabe: {
    title: "The Turkish alphabet: 29 letters",
    summary: "Recognise the letters in the Turkish alphabet and notice letters that may be new to you.",
    sections: [
      { heading: "Meet the letters", paragraphs: ["The Turkish alphabet has 29 letters. Here they are in order:"] },
      { heading: "Notice similar-looking letters", paragraphs: ["I and İ are different letters. O and Ö are different too. Writing and reading these letters accurately matters."] },
    ],
    practicePrompt: "How many letters are in the Turkish alphabet?",
    practiceFeedback: "That’s right. The Turkish alphabet has 29 letters.",
    sourceSupports: ["The 29 letters of the Turkish alphabet, their order, and letters not used in the alphabet."],
  },
  cogul: {
    title: "Plural suffix: -lar / -ler",
    summary: "Use the plural suffix to talk about more than one person or thing.",
    sections: [
      { heading: "More than one", paragraphs: ["A noun usually takes a plural suffix when it refers to more than one thing. The suffix is -lar or -ler, chosen according to the final vowel. Vowel harmony helps with most Turkish words, though there are exceptions."] },
      { heading: "Listen for the vowels", paragraphs: ["If the final vowel is a, ı, o, or u, -lar is usually used. If it is e, i, ö, or ü, -ler is usually used."] },
    ],
    practicePrompt: "Make “ev” (house) plural.",
    practiceFeedback: "That’s right. The final vowel in “ev” is e, so add -ler: evler.",
    sourceSupports: ["Vowel groups, the harmony principle, and exceptions. This is why the note says “usually”.", "Academic background on vowel harmony and suffix choice; advanced details are left out of this A1 note."],
  },
  "soru-eki": {
    title: "Yes/no question suffix: mı, mi, mu, mü",
    summary: "Ask a yes/no question and write the question suffix separately.",
    sections: [
      { heading: "Write the suffix separately", paragraphs: ["Use mı/mi/mu/mü for questions that expect yes or no. Write the question suffix as a separate word. The preceding word’s final vowel determines which form to use."] },
      { heading: "Add the person ending to the suffix", paragraphs: ["For “you”, attach the person ending to the question suffix: mi + sin → misin. Put the question mark at the end of the sentence."] },
    ],
    practicePrompt: "Choose the correct form: “Sen Türk ___?”",
    practiceFeedback: "That’s right. The final vowel in “Türk” is ü, so use mü; add the person ending sün: müsün.",
    sourceSupports: ["The separate spelling of the question suffix, its vowel-harmony forms, and person endings."],
  },
};
