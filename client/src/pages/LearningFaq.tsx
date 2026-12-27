import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { learningFaq } from "@/data/learningFaq";

const faqEnglish: Record<string, { category: string; question: string; answer: string; example: string }> = {
  "nerede-yasiyorsun": { category: "A1 · Me and my surroundings", question: "How do I answer “Where do you live?”", answer: "Add the location ending -da/-de/-ta/-te to a city name, then say “yaşıyorum” (I live). You do not need to share your real city; you can choose an imaginary one.", example: "Ankara’da yaşıyorum. / Berlin’de yaşıyorum. (I live in Ankara. / I live in Berlin.)" },
  "hangi-dili-biliyorsun": { category: "A1 · Me and my surroundings", question: "What does “Hangi dili biliyorsun?” mean?", answer: "The other person is asking which language you know. You can answer with “... biliyorum” (I know/speak ...) or name more than one language.", example: "İngilizce biliyorum. / Türkçe ve İngilizce biliyorum. (I speak English. / I speak Turkish and English.)" },
  "ad-sorusu": { category: "A1 · Introductions and privacy", question: "What can I say if I do not want to share my name?", answer: "You never have to share your name. You can use a nickname or an imaginary profile, or skip the question.", example: "Bana Ada diyebilirsin. / Adımı paylaşmak istemiyorum. (You can call me Ada. / I don’t want to share my name.)" },
  "nereden-geliyorsun": { category: "A1 · Introductions", question: "Are “Where are you from?” and “Where do you live?” the same?", answer: "No. “Nereden geliyorsun?” asks where you are from or where you came from. “Nerede yaşıyorsun?” asks which city you live in now. Sharing either detail is optional.", example: "İspanya’dan geliyorum. Ankara’da yaşıyorum. (I’m from Spain. I live in Ankara.)" },
  "memnun-oldum": { category: "A1 · Introductions", question: "When do people say “Memnun oldum”?", answer: "It is a polite phrase used after meeting someone. If the other person says it first, you can reply “Ben de memnun oldum” (Nice to meet you too).", example: "— Benim adım Lina. Memnun oldum. — Ben de memnun oldum. (— My name is Lina. Nice to meet you. — Nice to meet you too.)" },
};

export default function LearningFaq() {
  const params = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const requested = params.get("soru");
  const [query, setQuery] = useState("");
  const selected = learningFaq.find((item) => item.slug === requested);
  const filtered = useMemo(() => learningFaq.filter((item) => {
    const copy = faqEnglish[item.slug] ?? item;
    return `${copy.question} ${copy.answer} ${copy.category}`.toLocaleLowerCase("en-US").includes(query.toLocaleLowerCase("en-US"));
  }), [query]);
  const renderFaq = (item: (typeof learningFaq)[number]) => faqEnglish[item.slug] ?? item;
  const lessonHref = selected ? `/ogrenme?level=A1&unit=${selected.slug === "nereden-geliyorsun" || selected.slug === "memnun-oldum" ? "a1-1" : "a1-2"}&lesson=${selected.slug === "nereden-geliyorsun" || selected.slug === "memnun-oldum" ? "a1-tanisma" : "a1-2"}` : "";
  return <div className="subpage faq-page"><header className="subpage-header"><div className="container inner-hero"><p className="eyebrow"><span className="eyebrow-line" /> Learning support</p><h1>Questions <em>& answers.</em></h1><p>Short, practical explanations for A1 lessons. These are editorial learning notes; this page does not accept public posts or comments.</p></div></header><main className="container faq-main"><a className="faq-back" href="/ogrenme"><ArrowLeft size={15} /> Back to your learning space</a>{selected ? <article className="faq-answer" aria-labelledby="faq-title"><p className="eyebrow">{renderFaq(selected).category}</p><h2 id="faq-title">{renderFaq(selected).question}</h2><p>{renderFaq(selected).answer}</p><blockquote>{renderFaq(selected).example}</blockquote><a className="button button-primary" href={lessonHref}>Open the related lesson <ArrowRight size={15} /></a><p><a href="/soru-cevap">View all questions and answers</a></p></article> : <><label className="faq-search"><Search size={17} /><span className="visually-hidden">Search questions</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a question or topic" /></label><div className="faq-list">{filtered.map((item) => { const copy = renderFaq(item); return <article className="faq-card" key={item.slug}><p className="eyebrow">{copy.category}</p><h2><a href={`/soru-cevap?soru=${item.slug}`}>{copy.question}</a></h2><p>{copy.answer}</p><p className="faq-example">Example: {copy.example}</p><a className="faq-more" href={`/soru-cevap?soru=${item.slug}`}>Read the answer <ArrowRight size={14} /></a></article>; })}{filtered.length === 0 && <p role="status">No questions match this search.</p>}</div></>}</main></div>;
}
