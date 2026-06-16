/**
 * Meta Pixel olay katmanı.
 * Tüm olaylar Meta reklam optimizasyonunda kullanılabilecek şekilde adlandırılmıştır.
 * Standart olaylar (PageView, ViewContent) `track`, özel olaylar `trackCustom` ile gönderilir.
 */

type StandardEvent = "PageView" | "ViewContent";

type CustomEvent =
  | "StartInvestmentGuide"
  | "AnswerQuestion1"
  | "AnswerQuestion2"
  | "AnswerQuestion3"
  | "AnswerQuestion4"
  | "AnswerQuestion5"
  | "SubmitContact"
  | "ViewResult"
  | "ClickWhatsApp"
  | "RequestPriceList"
  | "RequestBrochure";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const STANDARD: Set<string> = new Set<StandardEvent>(["PageView", "ViewContent"]);

/** Soru adımına karşılık gelen olay adı. */
export function answerEvent(step: number): CustomEvent {
  return `AnswerQuestion${step}` as CustomEvent;
}

export function track(
  event: StandardEvent | CustomEvent,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    // Geliştirme ortamında gözlemlenebilir olsun:
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.debug("[pixel]", event, params ?? {});
    }
    return;
  }
  const method = STANDARD.has(event) ? "track" : "trackCustom";
  window.fbq(method, event, params ?? {});
}
