export const METRIKA_ID = 115023357;

export type Goal =
  | "click_phone" | "click_whatsapp" | "click_max" | "click_avito"
  | "form_lead" | "form_opt" | "video_play" | "farm_details";

export function reachGoal(goal: Goal) {
  if (typeof window === "undefined") return;
  (window as unknown as { ym?: (...a: unknown[]) => void }).ym?.(METRIKA_ID, "reachGoal", goal);
}

export function goalForHref(href: string): Goal | null {
  if (href.startsWith("tel:")) return "click_phone";
  if (/(^|\/\/)(wa\.me|api\.whatsapp\.com)/.test(href)) return "click_whatsapp";
  if (/\/\/(www\.)?max\.ru/.test(href)) return "click_max";
  if (/\/\/(www\.)?avito\.ru/.test(href)) return "click_avito";
  return null;
}

/** One listener covers every phone/WhatsApp/MAX/Avito link on the site. */
export function trackContactClicks() {
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href]");
    const goal = a && goalForHref(a.getAttribute("href") ?? "");
    if (goal) reachGoal(goal);
  }, true);
}
