import { describe, expect, it } from "vitest";
import { consultationSchema } from "@/lib/validation";

const validSubmission = {
  fullName: "Alex Tan",
  email: "alex@example.com",
  phone: "+65 8123 4567",
  preferredContactMethod: "whatsapp",
  goal: "Build strength",
  experience: "Some experience",
  coachingPreference: "Not sure yet",
  trainingLocation: "Flexible",
  preferredDays: ["Monday", "Wednesday"],
  preferredTime: "Evening",
  message: "I want to train consistently.",
  marketingConsent: false,
  privacyConsent: true,
  website: "",
};

describe("consultationSchema", () => {
  it("accepts a valid consultation request", () => {
    const parsed = consultationSchema.safeParse(validSubmission);
    expect(parsed.success).toBe(true);
  });

  it("requires privacy consent", () => {
    const parsed = consultationSchema.safeParse({
      ...validSubmission,
      privacyConsent: false,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.privacyConsent).toBeTruthy();
    }
  });

  it("rejects invalid contact details and long messages", () => {
    const parsed = consultationSchema.safeParse({
      ...validSubmission,
      fullName: "A",
      email: "not-an-email",
      phone: "abc",
      message: "x".repeat(1001),
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      expect(errors.fullName).toBeTruthy();
      expect(errors.email).toBeTruthy();
      expect(errors.phone).toBeTruthy();
      expect(errors.message).toBeTruthy();
    }
  });
});
