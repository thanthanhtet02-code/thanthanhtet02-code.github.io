import { z } from "zod";

const phoneRegex = /^[+()\-\s\d]{7,24}$/;

export const contactMethods = ["email", "phone", "whatsapp"] as const;
export const goals = [
  "Build strength",
  "Improve general fitness",
  "Lose body fat",
  "Improve confidence",
  "Return to exercise",
  "Other",
] as const;
export const experienceLevels = [
  "New to training",
  "Some experience",
  "Regularly training",
] as const;
export const coachingPreferences = [
  "One-to-one personal training",
  "Online coaching",
  "Not sure yet",
] as const;
export const trainingLocations = ["In person", "Online", "Flexible"] as const;
export const preferredTimes = ["Morning", "Afternoon", "Evening"] as const;
export const preferredDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone number."),
  preferredContactMethod: z.enum(contactMethods, {
    message: "Choose a contact method.",
  }),
  goal: z.enum(goals, {
    message: "Choose your main goal.",
  }),
  experience: z.enum(experienceLevels, {
    message: "Choose your current experience.",
  }),
  coachingPreference: z.enum(coachingPreferences, {
    message: "Choose a coaching preference.",
  }),
  trainingLocation: z.enum(trainingLocations, {
    message: "Choose a training location.",
  }),
  preferredDays: z.array(z.enum(preferredDays)).default([]),
  preferredTime: z.enum(preferredTimes, {
    message: "Choose a preferred time.",
  }),
  message: z
    .string()
    .trim()
    .max(1000, "Keep your message under 1000 characters.")
    .optional()
    .or(z.literal("")),
  marketingConsent: z.boolean().default(false),
  privacyConsent: z
    .boolean()
    .refine((value) => value, "You must agree to the Privacy Policy before submitting."),
  website: z.string().max(0).optional(),
});

export type ConsultationFormValues = z.input<typeof consultationSchema>;
export type ConsultationSubmission = z.output<typeof consultationSchema>;
