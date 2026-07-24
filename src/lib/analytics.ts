export type AnalyticsEvent =
  | "consultation_cta_clicked"
  | "consultation_form_started"
  | "consultation_form_submitted"
  | "service_viewed"
  | "contact_method_clicked";

type AnalyticsPayload = {
  label?: string;
  location?: string;
};

export function trackEvent(event: AnalyticsEvent, payload?: AnalyticsPayload) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent("site-analytics-event", {
      detail: {
        event,
        payload,
      },
    }),
  );
}
