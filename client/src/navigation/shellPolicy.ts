import { getRouteContract, memberNavigation, publicNavigation } from "./siteNavigation";

export type ShellAudience = "public" | "member";

export function getVisibleNavigation<T extends { authRequired?: boolean }>(
  navigation: readonly T[],
  isAuthenticated: boolean,
): T[] {
  return navigation.filter((item) => !item.authRequired || isAuthenticated);
}

export function getShellPolicy(pathname: string): {
  audience: ShellAudience;
  navigation: typeof publicNavigation;
  showSampleLessonCta: boolean;
} {
  const audience: ShellAudience = getRouteContract(pathname)?.audience === "member" ? "member" : "public";
  return {
    audience,
    navigation: audience === "member" ? memberNavigation : publicNavigation,
    showSampleLessonCta: audience === "public",
  };
}
