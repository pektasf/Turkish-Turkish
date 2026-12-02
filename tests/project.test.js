import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

test('Vite app entry files exist', () => {
  assert.ok(existsSync('index.html'));
  assert.ok(existsSync('src/main.jsx'));
  assert.ok(existsSync('src/styles.css'));
});

test('document declares Turkish language and application mount', () => {
  const html = readFileSync('index.html', 'utf8');
  assert.match(html, /<html lang="tr">/);
  assert.match(html, /id="root"/);
});

test('GitHub Pages base path matches repository name', () => {
  const config = readFileSync('vite.config.js', 'utf8');
  assert.match(config, /\/Turkish-Turkish\//);
});

test('homepage includes the core learning areas', () => {
  const app = readFileSync('src/main.jsx', 'utf8');
  for (const term of ['Dinleme', 'konuşma', 'okuma', 'yazmayı']) {
    assert.ok(app.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')));
  }
});
test('approved Turkish Academy design tokens are present', () => {
  const tokens = readFileSync('src/design-tokens.css', 'utf8');
  for (const value of ['#173d35', '#315e50', '#ede9df', '#f8f6f0', '#c58b54']) {
    assert.ok(tokens.includes(value), `Missing approved brand token: ${value}`);
  }
  const styles = readFileSync('src/styles.css', 'utf8');
  assert.match(styles, /design-tokens\.css/);
  assert.match(styles, /--ink:var\(--color-ink\)/);
});

test('role-based workspace pages are wired into the public app', () => {
  const app = readFileSync('src/main.jsx', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  const styles = readFileSync('src/workspace.css', 'utf8');
  assert.match(app, /import Workspace from '\.\/workspace\.jsx'/);
  assert.match(app, /window\.location\.hash === '#platform'/);
  for (const term of ['Genel bakış', 'Derslerim', 'Öğrenciler', 'Müfredat', 'Roller ve erişim', 'ÖRNEK VERİLER']) {
    assert.ok(workspace.includes(term), `Workspace is missing: ${term}`);
  }
  assert.match(workspace, /aria-label="Öğrenci ara"/);
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /:focus-visible/);
});


test('public positioning explains self-paced learning and optional teacher lessons', () => {
  const app = readFileSync('src/main.jsx', 'utf8');
  assert.match(app, /Kendi hızında öğren/);
  assert.match(app, /ders paketi/i);
  assert.match(app, /Global öğrenci topluluğu/);
  assert.match(app, /Resmî sertifika veya diploma verilmez/);
});

test('public site does not imply active account registration in the prototype', () => {
  const app = readFileSync('src/main.jsx', 'utf8');
  assert.match(app, /hesap ve kayıt işlemleri henüz aktif değildir/);
});


test('technical architecture keeps learning, community and teacher services separate', () => {
  const architecture = readFileSync('docs/technical-architecture.md', 'utf8');
  for (const term of ['## 1. Ürün sınırları', '## 3. Alan modeli', '## 4. Kritik iş kuralları', '## 5. Güvenlik modeli', '## 7. Uygulama sırası']) {
    assert.ok(architecture.includes(term), `Architecture document is missing: ${term}`);
  }
  for (const term of ['entitlements', 'session_ledger', 'RLS', 'service-role', 'resmî/akredite sertifika']) {
    assert.ok(architecture.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')), `Architecture policy is missing: ${term}`);
  }
});

test('quality process requires tests before implementation and release', () => {
  const plan = readFileSync('docs/inside-pages-plan.md', 'utf8');
  assert.match(plan, /Test senaryoları → Uygulama/);
  assert.match(plan, /Zorunlu kalite kapıları ve test disiplini/);
  assert.match(plan, /Başarısız veya bekleyen GitHub Actions çalışması başarılı olarak raporlanmaz/);
});


test('UX information architecture defines role-specific flows and honest prototype boundaries', () => {
  const ux = readFileSync('docs/ux-information-architecture.md', 'utf8');
  for (const term of [
    '## 2. Bilgi mimarisi ve gezinme',
    '## 3. Ana sayfa şablonları',
    '## 4. Ders ve öğrenme deneyimi',
    '## 5. Öğretmen desteği ve ticari ayrım',
    '## 8. Prototipte dürüstlük',
    '## 10. Kabul kriterleri',
    'Kaldığın yerden devam et',
    'Paket seans bakiyesi',
    'resmî sertifika'
  ]) {
    assert.ok(ux.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')), `UX specification is missing: ${term}`);
  }
});


test('student workspace separates community and optional teacher services from self-paced learning', () => {
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  const styles = readFileSync('src/workspace.css', 'utf8');
  for (const term of ['Topluluk', 'Öğretmen desteği', 'teacherSupportPage', 'communityPage', 'öğretmen desteği zorunlu değil', 'satın alma ve rezervasyon bu prototipte etkin değildir']) {
    assert.ok(workspace.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')), `Student experience is missing: ${term}`);
  }
  assert.match(styles, /\.wa-support-grid/);
  assert.match(styles, /@media\(max-width:760px\)/);
});

test('A1 lesson experience provides structured self-paced learning and honest media boundaries', () => {
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  const styles = readFileSync('src/workspace.css', 'utf8');
  for (const term of ['Kelime keşfi', 'Dil bilgisi', 'Dinleme', 'Konuşma', 'Okuma', 'Yazma', 'Geniş zaman', 'Ayşe’nin bir günü', 'Bir öğrencinin günü', 'lessonDraft', 'completedLessonStages', 'Bu taslak yalnızca açık oturumda tutulur', 'Ses kaydı bu prototipte henüz bağlı değil', 'Mikrofon kaydı bu prototipte etkin değildir']) {
    assert.ok(workspace.includes(term), `Lesson experience is missing: ${term}`);
  }
  assert.match(styles, /\.wa-learning-tabs/);
  assert.match(styles, /\.wa-writing-area/);
  assert.match(styles, /@media\(max-width:760px\)/);
});

test('A1 curriculum defines a coherent six-unit, 24-lesson learning path', () => {
  const curriculum = readFileSync('src/curriculum.js', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  for (const term of ['Merhaba! Tanışalım', 'Ailem', 'Günlük rutinimi anlatıyorum', 'Yol tarifi alıyorum', 'Kafede sipariş veriyorum', 'A1 öğrenme yolculuğum', 'outcomes:', 'vocabulary:', 'grammar:', 'task:', 'assessment:']) {
    assert.ok(curriculum.includes(term), `A1 curriculum is missing: ${term}`);
  }
  assert.match(curriculum, /number: '06'/);
  assert.match(workspace, /A1_CURRICULUM\.map/);
  assert.match(workspace, /<strong>6<\/strong><span>Ünite/);
  assert.match(workspace, /CEFR A1 tanımlayıcılarıyla uyumlu/);
  assert.match(workspace, /örnek veridir/);
});

test('A1 Unit 1 contains four complete self-paced lessons with practice and assessment', () => {
  const lessons = readFileSync('src/unit-one-lessons.js', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  for (const term of ['Merhaba! Tanışalım', 'Benim adım…', 'Nerelisin? Nerede yaşıyorsun?', 'Kendimi tanıtıyorum', 'objective:', 'sections:', 'check:', 'writing:', 'Memnun oldum.', 'Nerede yaşıyorsun?', '5–6 cümlelik']) {
    assert.ok(lessons.includes(term), `Unit 1 lesson content is missing: ${term}`);
  }
  assert.match(lessons, /id: 'a1-u1-l4'/);
  assert.match(workspace, /A1_UNIT_01_LESSONS\[lessonIndex\]/);
  assert.match(workspace, /page==='unitOneLesson'\?unitOneLessonPage\(\)/);
  assert.match(workspace, /Ders içeriği hazır/);
});


test('A1 Unit 1 lessons include explicit reading and transcript-based listening practice with honest audio limits', () => {
  const lessons = readFileSync('src/unit-one-lessons.js', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  assert.equal((lessons.match(/title: 'Dinleme çalışması · metin'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Okuma ve anlama'/g) || []).length, 4);
  assert.equal((lessons.match(/ses dosyası henüz yok/g) || []).length, 4);
  assert.match(lessons, /Biz İtalya’danız/);
  assert.match(workspace, /Ders içeriği hazır/);
});


test('A1 Unit 2 contains four complete lessons and is reachable from the curriculum', () => {
  const lessons = readFileSync('src/unit-two-lessons.js', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  for (const term of ['Ailem', 'Bu kim? Bu ne?', 'Sahip olduklarımız', 'Ailemi ve çevremi anlatıyorum', 'objective:', 'sections:', 'check:', 'writing:', 'iyelik eki', 'bu, şu, o', 'var ve yok', 'küçük bir ev']) {
    assert.ok(lessons.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')), `Unit 2 content is missing: ${term}`);
  }
  assert.equal((lessons.match(/id: 'a1-u2-l[1-4]'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Dinleme çalışması · metin'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Okuma ve anlama'/g) || []).length, 4);
  assert.equal((lessons.match(/ses dosyası henüz yok/g) || []).length, 4);
  assert.match(workspace, /A1_UNIT_02_LESSONS\[lessonIndex\]/);
  assert.match(workspace, /page==='unitTwoLesson'\?unitTwoLessonPage\(\)/);
  assert.match(workspace, /unitNumber="02"/);
});


test('A1 Unit 3 contains four complete lessons and is reachable from the curriculum', () => {
  const lessons = readFileSync('src/unit-three-lessons.js', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  for (const term of ['Bir günüm nasıl geçiyor?', 'Saat kaç?', 'Günlük rutinimi anlatıyorum', 'Hafta içi ve hafta sonu', 'geniş zaman', 'sıklık ifadeleri', 'Saat üç buçuk.', 'Pazartesi', 'check:', 'writing:']) {
    assert.ok(lessons.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')), `Unit 3 content is missing: ${term}`);
  }
  assert.equal((lessons.match(/id: 'a1-u3-l[1-4]'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Dinleme çalışması · metin'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Okuma ve anlama'/g) || []).length, 4);
  assert.equal((lessons.match(/ses dosyası henüz yok/g) || []).length, 4);
  assert.match(workspace, /A1_UNIT_03_LESSONS\[lessonIndex\]/);
  assert.match(workspace, /page==='unitThreeLesson'\?unitThreeLessonPage\(\)/);
  assert.match(workspace, /unitNumber="03"/);
});


test('A1 Unit 4 contains four complete city-life lessons and is reachable from the curriculum', () => {
  const lessons = readFileSync('src/unit-four-lessons.js', 'utf8');
  const workspace = readFileSync('src/workspace.jsx', 'utf8');
  for (const term of ['Şehrimdeki yerler', 'Nerede? Nereye?', 'Yol tarifi alıyorum', 'Şehirde bir gün', 'bulunma hâli', 'yönelme hâli', 'sağa dön', 'sola dön', 'otobüs', 'check:', 'writing:']) {
    assert.ok(lessons.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')), `Unit 4 content is missing: ${term}`);
  }
  assert.equal((lessons.match(/id: 'a1-u4-l[1-4]'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Dinleme çalışması · metin'/g) || []).length, 4);
  assert.equal((lessons.match(/title: 'Okuma ve anlama'/g) || []).length, 4);
  assert.equal((lessons.match(/Ses dosyası henüz yok/g) || []).length, 4);
  assert.ok(workspace.includes('A1_UNIT_04_LESSONS[lessonIndex]'));
  assert.ok(workspace.includes("page==='unitFourLesson'?unitFourLessonPage():"));
  assert.match(workspace, /unitNumber="04"/);
});
