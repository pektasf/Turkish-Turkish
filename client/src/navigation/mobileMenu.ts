export const MOBILE_MENU_ID = "mobile-primary-navigation";

export function mobileMenuButtonLabel(open: boolean): string {
  return open ? "Menüyü kapat" : "Menüyü aç";
}

export function shouldCloseMobileMenuOnKeydown(event: Pick<KeyboardEvent, "key">): boolean {
  return event.key === "Escape";
}
