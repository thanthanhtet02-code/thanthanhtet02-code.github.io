import { randomUUID } from "node:crypto";
import type { ConsultationSubmission } from "@/lib/validation";

export type ConsultationResult = {
  id: string;
  mode: "mock";
  receivedAt: string;
};

export async function submitConsultation(
  data: ConsultationSubmission,
): Promise<ConsultationResult> {
  const mode = process.env.CONSULTATION_DELIVERY_MODE ?? "mock";
  void data;

  if (process.env.NODE_ENV === "development") {
    await new Promise((resolve) => setTimeout(resolve, 450));
  }

  if (mode !== "mock") {
    // Future delivery integrations can be added here without changing form code:
    // Resend, Formspree, Supabase, Firebase, HubSpot, or another CRM.
  }

  return {
    id: randomUUID(),
    mode: "mock",
    receivedAt: new Date().toISOString(),
  };
}
