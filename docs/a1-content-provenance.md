# A1 içerik kaynak izi ve kalite notu

## Kapsam

Bu doküman, `client/src/data/a1Curriculum.ts` içindeki 12 ünite ile `client/src/pages/LearningLibrary.tsx` içindeki A1 Seviye 1 dersinin nasıl tasarlandığını ve hangi kaynakların yalnızca pedagojik kontrol amacıyla kullanıldığını kaydeder. Öğrenci ekranında kaynak listesi gösterilmez.

## Pedagojik çapraz kontrol

- **CEFR / Council of Europe:** A1 hedefleri, öğrencinin temel günlük ifadeleri anlaması, basit kalıplarla etkileşime girmesi ve kişisel bilgileri paylaşması gibi “can-do” davranışları etrafında yazıldı. CEFR’nin seviyeleri dilbilgisi listesi olarak değil, beceri ve iletişim çıktıları olarak tanımladığı özellikle dikkate alındı.
- **A1 beceri dengesi:** Her ünitede dinleme, konuşma, okuma ve yazma çıktısı ayrı yazıldı. Ünite görevi, ölçme göstergesi ve “yapabiliyorum” diliyle ilişkilendirildi.
- **Açık lisanslı örnek:** COERLL’nin Türkçe OER kataloğundaki CC BY materyal; okuma-dinleme-görüntüleme, yazma-konuşma, kelime/dilbilgisi ve kültür etkinliklerinin birlikte tasarlanabileceğini kontrol etmek için incelendi. Bu projeye metin, diyalog, soru, görsel, karakter veya ses kopyalanmadı.
- **Kullanıcı tarafından sağlanan analiz:** 12 üniteli sıra ve öğrenme alanları, kullanıcı tarafından sağlanan karşılaştırmalı A1 analizinden alındı; öğrenciye sunulan örnek ve etkinlikler yeniden yazıldı.

## Lisans ve özgünlük kararı

Kaynaklar içerik kopyalama kaynağı değil, hedef ve etkinlik türü doğrulama kaynağıdır. Öğrenci ekranındaki metinler, diyaloglar, kelime örnekleri, soru seçenekleri, geri bildirimler ve ders etkileşimleri Türkçe Akademi için özgün yazılmıştır. YEE veya başka bir yayınevinin kitaplarındaki özgün metin, karakter, görsel, ses veya soru aynen kullanılmamıştır. Açık lisanslı bir materyal ileride yeniden kullanılacaksa lisans, atıf, türev eser ve medya koşulları ayrı bir içerik incelemesinden geçirilmelidir.

## İçerik QA kontrolü

- Türkçe karakterler (`ç, ğ, ı, İ, ö, ş, ü`) kaynak dosyası ve build çıktısında korunuyor.
- A1 Seviye 1 yönergeleri kısa fiil cümleleriyle yazıldı; her etkinlikte cevap geri bildirimi bulunuyor.
- Doğru cevaplar: selamlaşma seçimi **Merhaba**, boşluk doldurma **Merhaba**, final mini test **Merhaba**.
- Ders tamamlanması mevcut `lessonProgress.complete` prosedürüne bağlandı; yeni bir ilerleme tablosu veya mevcut kayıtları dönüştüren işlem eklenmedi.
- Resmî CEFR onayı veya sertifika iddiası kullanılmıyor; içerik CEFR hedefleriyle uyumlu olacak şekilde tasarlanmış bir öğrenme rotasıdır.

## Kaynaklar

1. Council of Europe, “CEFR Descriptors”: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors
2. Council of Europe, “The CEFR Levels”: https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions
3. COERLL / University of Texas at Austin, “Turkish Materials”: https://coerll.utexas.edu/coerll/materials/language/turkish/ — katalog kaydı CC BY olarak belirtilen açık eğitim kaynağı; bu projede içerik kopyalanmamıştır.
4. Kullanıcı tarafından sağlanan karşılaştırmalı analiz: `/home/ubuntu/upload/turkce-akademi_a1_karsilastirmali-analiz.md` — proje içi kaynak; özgün ürün içeriği olarak aynen yeniden yayımlanmamıştır.
