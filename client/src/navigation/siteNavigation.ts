export type RouteAudience = "public" | "member" | "operations";
export type RoutePhase = "live" | "preview" | "planned";

export type SiteRoute = {
  path: string;
  label: string;
  audience: RouteAudience;
  phase: RoutePhase;
  primaryCta?: string;
  authRequired?: boolean;
};

export type AppRoute = { path: string; component: "Home" | "Courses" | "LevelTest" | "Notes" | "Curriculum" | "StudentDashboard" | "AdminDashboard" | "LearningLibrary" | "WritingPractice" | "SpeakingPractice" | "Profile" | "LearningFaq" | "Membership" | "CommunityPreview" | "Moderation" };

/** Canonical inventory of actual page routes. `/404` is an error route, not content. */
export const APP_ROUTES: readonly AppRoute[] = [
  { path: "/", component: "Home" },
  { path: "/dersler", component: "Courses" },
  { path: "/uyelik", component: "Membership" },
  { path: "/topluluk", component: "CommunityPreview" },
  { path: "/seviye-testi", component: "LevelTest" },
  { path: "/notlar", component: "Notes" },
  { path: "/mufredat", component: "Curriculum" },
  { path: "/ogrenci-paneli", component: "StudentDashboard" },
  { path: "/yonetim", component: "AdminDashboard" },
  { path: "/moderasyon", component: "Moderation" },
  { path: "/ogrenme", component: "LearningLibrary" },
  { path: "/yazma", component: "WritingPractice" },
  { path: "/konusma", component: "SpeakingPractice" },
  { path: "/profil", component: "Profile" },
  { path: "/soru-cevap", component: "LearningFaq" },
] as const;

export type AppRoutePath = (typeof APP_ROUTES)[number]["path"];
export const isRouted = (pathname: string): boolean => APP_ROUTES.some((route) => route.path === pathname);

/** Single source for navigation/CTA review. */
export const siteRoutes: SiteRoute[] = [
  { path: "/", label: "Ana sayfa", audience: "public", phase: "live", primaryCta: "Üye olmadan dene" },
  { path: "/dersler", label: "Kurslar", audience: "public", phase: "live", primaryCta: "Öğrenme yollarını gör" },
  { path: "/uyelik", label: "Üyelik", audience: "public", phase: "preview", primaryCta: "Ücretsiz örnek dersi dene" },
  { path: "/topluluk", label: "Topluluk", audience: "public", phase: "preview", primaryCta: "Topluluk modelini gör" },
  { path: "/seviye-testi", label: "Seviye testi", audience: "public", phase: "live", primaryCta: "Teste başla" },
  { path: "/mufredat", label: "Müfredat", audience: "public", phase: "live", primaryCta: "A1 rotasını gör" },
  { path: "/notlar", label: "Notlar", audience: "public", phase: "live", primaryCta: "Notu oku" },
  { path: "/soru-cevap", label: "Soru-cevap", audience: "public", phase: "live", primaryCta: "Yanıtları incele" },
  { path: "/ogrenme", label: "Öğrenme alanı", audience: "member", phase: "live", primaryCta: "Kaldığın yerden devam et" },
  { path: "/yazma", label: "Yazma atölyesi", audience: "member", phase: "live", primaryCta: "Görev seç" },
  { path: "/konusma", label: "Konuşma pratiği", audience: "member", phase: "live", primaryCta: "Pratiğe başla" },
  { path: "/profil", label: "Profil", audience: "member", phase: "live", primaryCta: "Tercihleri düzenle", authRequired: true },
  { path: "/ogrenci-paneli", label: "Öğrenci paneli", audience: "member", phase: "live", primaryCta: "Kaldığın yerden devam et", authRequired: true },
  { path: "/topluluk/sinif/:id", label: "Sınıf kanalı", audience: "member", phase: "planned", primaryCta: "Kanala dön", authRequired: true },
  { path: "/yonetim", label: "Yönetim", audience: "operations", phase: "live", authRequired: true },
  { path: "/moderasyon", label: "Community moderation", audience: "operations", phase: "live", authRequired: true },
];

export const publicNavigation = siteRoutes.filter((route) => route.audience === "public" && route.phase !== "planned" && isRouted(route.path));
export const memberNavigation = siteRoutes.filter((route) => route.audience === "member" && route.phase !== "planned" && isRouted(route.path));

export function getRouteContract(pathname: string): SiteRoute | undefined {
  return siteRoutes.find((route) => route.path === pathname || (route.path.includes(":id") && pathname.startsWith(route.path.replace(":id", ""))));
}
