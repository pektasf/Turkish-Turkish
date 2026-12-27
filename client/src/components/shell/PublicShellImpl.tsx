import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Menu, X } from "lucide-react";
import { getShellPolicy, getVisibleNavigation } from "@/navigation/shellPolicy";
import { MOBILE_MENU_ID } from "@/navigation/mobileMenu";
import { startLogin } from "@/const";
import { SAMPLE_LESSON_ROUTE } from "@/features/learning/learningUrl";
import { useAuth } from "@/_core/hooks/useAuth";
import { useActivePath } from "@/navigation/useActivePath";

const MENU_ID = MOBILE_MENU_ID;
const englishLandingLabels: Record<string, string> = {
  "/dersler": "How it works",
  "/uyelik": "Ways to learn",
  "/topluluk": "Community",
  "/seviye-testi": "Level check",
  "/mufredat": "Curriculum",
  "/notlar": "Learning notes",
  "/soru-cevap": "Help",
  "/ogrenme": "Learn",
  "/yazma": "Writing",
  "/konusma": "Speaking",
  "/profil": "Profile",
  "/ogrenci-paneli": "My learning",
};
const englishPublicPaths = new Set(["/", ...Object.keys(englishLandingLabels)]);
const isEnglishPublicPath = (path: string) => englishPublicPaths.has(path)
  || (path === "/ogrenme" && new URLSearchParams(window.location.search).get("sample") === "1");

export function MobileMenu({ onNavigate, activePath, onLogin, isAuthenticated }: { onNavigate: () => void; activePath: string; onLogin: () => void; isAuthenticated: boolean }) {
  const policy = getShellPolicy(activePath);
  const englishLanding = isEnglishPublicPath(activePath);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const closeAndRestore = () => { setOpen(false); trigger.current?.focus(); };
  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeAndRestore(); return; }
      if (event.key !== "Tab" || !panel.current) return;
      const nodes = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'));
      if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const onPointer = (event: PointerEvent) => {
      if (!panel.current?.contains(event.target as Node) && !trigger.current?.contains(event.target as Node)) closeAndRestore();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onPointer); };
  }, [open]);
  const close = () => { setOpen(false); onNavigate(); };
  const navItems = getVisibleNavigation(policy.navigation, isAuthenticated).filter((item) => policy.audience === "member" || item.path !== "/").slice(0, 4);
  return <div className="public-mobile-nav">
    <button ref={trigger} className="public-menu-trigger" type="button" aria-label={open ? englishLanding ? "Close menu" : "Menüyü kapat" : englishLanding ? "Open menu" : "Menüyü aç"} aria-expanded={open} aria-controls={MENU_ID} onClick={() => setOpen((value) => !value)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    {open && <div className="public-menu-backdrop"><nav ref={panel} id={MENU_ID} className="public-mobile-panel" aria-label={englishLanding ? "Main navigation" : policy.audience === "member" ? "Üye navigasyonu" : "Site navigasyonu"}>
      {navItems.map((item) => <Link key={item.path} href={item.path} onClick={close}><span data-current={activePath === item.path ? "page" : undefined}>{englishLanding ? englishLandingLabels[item.path] ?? item.label : item.label}</span></Link>)}
      {policy.audience === "public" && <button type="button" onClick={() => { close(); onLogin(); }}>{englishLanding ? "Sign in" : "Giriş yap"}</button>}
      {policy.showSampleLessonCta && <Link className="button button-primary" href={SAMPLE_LESSON_ROUTE} onClick={close}>{englishLanding ? "Try a free lesson" : "Ücretsiz örnek ders"} <ArrowRight size={15} /></Link>}
    </nav></div>}
  </div>;
}

export function SiteHeader({ variant = "default" }: { variant?: "default" | "navy" }) {
  const activePath = useActivePath();
  const auth = useAuth();
  const login = () => startLogin();
  const policy = getShellPolicy(activePath);
  const englishLanding = isEnglishPublicPath(activePath);
  const items = getVisibleNavigation(policy.navigation, !auth.loading && auth.isAuthenticated).filter((item) => policy.audience === "member" || item.path !== "/").slice(0, 4);
  return <header className={`public-site-header public-site-header-${variant}`} data-shell={policy.audience}>
    <div className="container public-header-inner">
      <Link className="brand" href="/" aria-label={englishLanding ? "Turkish Akademi home" : "Türkçe Akademi ana sayfa"} aria-current={activePath === "/" ? "page" : undefined}><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></Link>
      <nav className="public-desktop-nav" aria-label={englishLanding ? "Main navigation" : policy.audience === "member" ? "Üye navigasyonu" : "Site navigasyonu"}>
        {items.map((item) => <Link key={item.path} href={item.path} aria-current={activePath === item.path ? "page" : undefined}>{englishLanding ? englishLandingLabels[item.path] ?? item.label : item.label}</Link>)}
        {policy.audience === "public" && (!auth.loading && auth.isAuthenticated ? <Link href="/ogrenci-paneli">{englishLanding ? "My learning" : "Panelim"}</Link> : <button className="public-login" type="button" onClick={login}>{englishLanding ? "Sign in" : "Giriş yap"}</button>)}
        {policy.showSampleLessonCta && <Link className="button button-primary public-level-cta" href={SAMPLE_LESSON_ROUTE}>{englishLanding ? "Try a free lesson" : "Ücretsiz örnek ders"} <ArrowRight size={15} /></Link>}
      </nav>
      <MobileMenu activePath={activePath} onNavigate={() => {}} onLogin={login} isAuthenticated={!auth.loading && auth.isAuthenticated} />
    </div>
  </header>;
}

export function SiteFooter() {
  const activePath = useActivePath();
  const englishLanding = isEnglishPublicPath(activePath);
  const columns = englishLanding ? [
    { title: "Learn", links: [["Courses", "/dersler"], ["Ways to learn", "/uyelik"], ["Community", "/topluluk"]] },
    { title: "Practice", links: [["Level check", "/seviye-testi"], ["Writing practice", "/yazma"], ["Speaking practice", "/konusma"]] },
    { title: "Resources", links: [["Curriculum", "/mufredat"], ["Learning notes", "/notlar"], ["Questions & answers", "/soru-cevap"]] },
  ] : [
    { title: "Öğren", links: [["Kurslar", "/dersler"], ["Üyelik", "/uyelik"], ["Topluluk", "/topluluk"]] },
    { title: "Pratik", links: [["Seviye testi", "/seviye-testi"], ["Yazma atölyesi", "/yazma"], ["Konuşma pratiği", "/konusma"]] },
    { title: "Kaynaklar", links: [["Müfredat", "/mufredat"], ["Notlar", "/notlar"], ["Soru-cevap", "/soru-cevap"]] },
  ];
  return <footer className="public-site-footer" data-shell="public"><div className="container public-footer-inner"><Link className="brand" href="/" aria-label={englishLanding ? "Turkish Akademi home" : "Türkçe Akademi ana sayfa"}><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></Link><div className="public-footer-columns">{columns.map((column) => <section key={column.title}><h2>{column.title}</h2>{column.links.map(([label, path]) => <Link key={path} href={path} aria-current={activePath === path && ["/ogrenme", "/yazma", "/konusma"].includes(path) ? "page" : undefined}>{label}</Link>)}</section>)}</div><p>{englishLanding ? "A small step. A real conversation." : "© 2026 Türkçe Akademi"}</p></div></footer>;
}

export default function PublicShell({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "navy" }) {
  const activePath = useActivePath();
  const skipLabel = isEnglishPublicPath(activePath) ? "Skip to content" : "İçeriğe geç";
  return <div className="public-shell"><a className="public-skip-link" href="#main-content">{skipLabel}</a><SiteHeader variant={variant} /><div id="main-content">{children}</div><SiteFooter /></div>;
}
