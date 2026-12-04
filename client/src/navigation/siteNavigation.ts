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

/** Single source for navigation/CTA review. It is intentionally data-only in Phase 0. */
export const siteRoutes: SiteRoute[] = [
  { path: "/", label: "Ana sayfa", audience: "public", phase: "live", primaryCta: "Üye olmadan dene" },
  { path: "/dersler", label: "Dersler", audience: "public", phase: "live", primaryCta: "Başvuru yap" },
  { path: "/seviye-testi", label: "Seviyeni ölç", audience: "public", phase: "live", primaryCta: "Teste başla" },
  { path: "/mufredat", label: "Müfredat", audience: "public", phase: "live", primaryCta: "A1 rotasını gör" },
  { path: "/notlar", label: "Ücretsiz notlar", audience: "public", phase: "live", primaryCta: "Notu oku" },
  { path: "/ogrenme", label: "Öğrenme alanı", audience: "member", phase: "live", primaryCta: "Kaldığın yerden devam et" },
  { path: "/yazma", label: "Yazma atölyesi", audience: "member", phase: "live", primaryCta: "Görev seç" },
  { path: "/konusma", label: "Konuşma pratiği", audience: "member", phase: "live", primaryCta: "Pratiğe başla" },
  { path: "/ogrenci-paneli", label: "Öğrenci paneli", audience: "member", phase: "live", primaryCta: "Kaldığın yerden devam et", authRequired: true },
  { path: "/profil", label: "Profil", audience: "member", phase: "planned", primaryCta: "Tercihleri düzenle", authRequired: true },
  { path: "/topluluk", label: "Topluluk yaklaşımı", audience: "public", phase: "preview", primaryCta: "Topluluk modelini gör" },
  { path: "/topluluk/sinif/:id", label: "Sınıf kanalı", audience: "member", phase: "planned", primaryCta: "Kanala dön", authRequired: true },
  { path: "/yonetim", label: "Yönetim", audience: "operations", phase: "live", authRequired: true },
];

export const publicNavigation = siteRoutes.filter((route) => route.audience === "public" && route.phase !== "planned");
export const memberNavigation = siteRoutes.filter((route) => route.audience === "member" && route.phase !== "planned");

export function getRouteContract(pathname: string): SiteRoute | undefined {
  return siteRoutes.find((route) => route.path === pathname || (route.path.includes(":id") && pathname.startsWith(route.path.replace(":id", ""))));
}
