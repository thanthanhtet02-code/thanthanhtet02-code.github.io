"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import {
  coachingPreferences,
  consultationSchema,
  contactMethods,
  experienceLevels,
  goals,
  preferredDays,
  preferredTimes,
  trainingLocations,
  type ConsultationFormValues,
  type ConsultationSubmission,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type SubmissionState = "idle" | "success" | "error";

const defaultValues: ConsultationFormValues = {
  fullName: "",
  email: "",
  phone: "",
  preferredContactMethod: "email",
  goal: "Build strength",
  experience: "New to training",
  coachingPreference: "Not sure yet",
  trainingLocation: "Flexible",
  preferredDays: [],
  preferredTime: "Morning",
  message: "",
  marketingConsent: false,
  privacyConsent: false,
  website: "",
};

export function ConsultationForm() {
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");
  const [started, setStarted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues, undefined, ConsultationSubmission>({
    resolver: zodResolver(consultationSchema),
    defaultValues,
  });

  const status = useMemo(() => {
    if (submissionState === "success") {
      return {
        icon: CheckCircle2,
        title: "Your consultation request has been received.",
        copy: "Thank you for sharing your details. The trainer will review your request and contact you using your preferred method.",
        tone: "success",
      };
    }

    if (submissionState === "error") {
      return {
        icon: AlertCircle,
        title: "We could not submit your request.",
        copy: "Please try again or contact us directly.",
        tone: "error",
      };
    }

    return null;
  }, [submissionState]);

  function markStarted() {
    if (!started) {
      setStarted(true);
      trackEvent("consultation_form_started", { location: "book_page" });
    }
  }

  async function onSubmit() {
    setSubmissionState("idle");

    await new Promise((resolve) => window.setTimeout(resolve, 850));
    trackEvent("consultation_form_submitted", { location: "book_page" });
    setSubmissionState("success");
    reset(defaultValues);
  }

  if (submissionState === "success" && status) {
    const Icon = status.icon;

    return (
      <div
        aria-live="polite"
        className="border border-[#2f7a52]/20 bg-[#2f7a52]/10 p-6 sm:p-8"
      >
        <Icon aria-hidden="true" className="size-10 text-success" />
        <h2 className="mt-5 font-display text-2xl font-bold">{status.title}</h2>
        <p className="mt-3 leading-7 text-text-secondary">{status.copy}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="secondary">
            Return to Home
          </Button>
          <Button href="/coaching">View Coaching Options</Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="tech-panel grid gap-8 border border-[#1c2b2c] bg-surface p-5 shadow-[12px_12px_0_#1c2b2c] sm:p-8"
      noValidate
      onFocus={markStarted}
      onSubmit={handleSubmit(onSubmit)}
    >
      {status ? (
        <div
          aria-live="polite"
          className="border border-[#b54747]/20 bg-[#b54747]/10 p-4"
        >
          <div className="flex gap-3">
            <AlertCircle aria-hidden="true" className="mt-1 size-5 shrink-0 text-error" />
            <div>
              <p className="font-semibold text-error">{status.title}</p>
              <p className="mt-1 text-sm leading-6 text-text-secondary">
                {status.copy} Email{" "}
                <a className="font-semibold text-primary" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>{" "}
                or call{" "}
                <a
                  className="font-semibold text-primary"
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                >
                  {siteConfig.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <fieldset className="grid gap-5">
        <legend className="font-display text-xl font-bold">Contact details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            error={errors.fullName?.message}
            label="Full name"
            registration={register("fullName")}
          />
          <TextField
            error={errors.email?.message}
            label="Email"
            registration={register("email")}
            type="email"
          />
          <TextField
            error={errors.phone?.message}
            label="Phone number"
            registration={register("phone")}
            type="tel"
          />
          <SelectField
            error={errors.preferredContactMethod?.message}
            label="Preferred contact method"
            options={contactMethods.map((item) => ({
              label: item === "whatsapp" ? "WhatsApp" : capitalise(item),
              value: item,
            }))}
            registration={register("preferredContactMethod")}
          />
        </div>
      </fieldset>

      <fieldset className="grid gap-5">
        <legend className="font-display text-xl font-bold">Training details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            error={errors.goal?.message}
            label="Main goal"
            options={goals.map(toOption)}
            registration={register("goal")}
          />
          <SelectField
            error={errors.experience?.message}
            label="Current experience"
            options={experienceLevels.map(toOption)}
            registration={register("experience")}
          />
          <SelectField
            error={errors.coachingPreference?.message}
            label="Preferred coaching"
            options={coachingPreferences.map(toOption)}
            registration={register("coachingPreference")}
          />
          <SelectField
            error={errors.trainingLocation?.message}
            label="Preferred training location"
            options={trainingLocations.map(toOption)}
            registration={register("trainingLocation")}
          />
          <SelectField
            error={errors.preferredTime?.message}
            label="Preferred time"
            options={preferredTimes.map(toOption)}
            registration={register("preferredTime")}
          />
          <div className="sm:col-span-2">
            <span className="mb-3 block text-sm font-semibold">
              Preferred days
            </span>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {preferredDays.map((day) => (
                <label
                  className="flex min-h-11 items-center gap-3 rounded-[3px] border border-border bg-background px-3 py-2 text-sm"
                  key={day}
                >
                  <input
                    className="size-4 rounded border-border text-primary focus:ring-primary"
                    type="checkbox"
                    value={day}
                    {...register("preferredDays")}
                  />
                  {day}
                </label>
              ))}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold" htmlFor="message">
              Additional message
            </label>
            <textarea
              className={fieldClass(Boolean(errors.message))}
              id="message"
              maxLength={1000}
              rows={5}
              {...register("message")}
            />
            {errors.message ? <ErrorText>{errors.message.message}</ErrorText> : null}
          </div>
        </div>
      </fieldset>

      <input
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        tabIndex={-1}
        type="text"
        {...register("website")}
      />

      <div className="grid gap-3">
        <label className="flex gap-3 border border-border bg-background p-4 text-sm leading-6">
          <input
            className="mt-1 size-4 rounded border-border text-primary focus:ring-primary"
            type="checkbox"
            {...register("privacyConsent")}
          />
          <span>
            I agree that my information may be used to respond to this
            consultation request, as explained in the{" "}
            <Link className="font-semibold text-primary underline" href="/privacy">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent ? (
          <ErrorText>{errors.privacyConsent.message}</ErrorText>
        ) : null}
        <label className="flex gap-3 border border-border bg-background p-4 text-sm leading-6">
          <input
            className="mt-1 size-4 rounded border-border text-primary focus:ring-primary"
            type="checkbox"
            {...register("marketingConsent")}
          />
          <span>I would like to receive occasional service updates.</span>
        </label>
      </div>

      <Button className="w-full sm:w-auto" disabled={isSubmitting} type="submit">
        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <Send aria-hidden="true" className="size-4" />
        )}
        {isSubmitting ? "Sending Request" : "Submit Consultation Request"}
      </Button>
    </form>
  );
}

function TextField({
  label,
  registration,
  error,
  type = "text",
}: {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>
      <input className={fieldClass(Boolean(error))} id={id} type={type} {...registration} />
      {error ? <ErrorText>{error}</ErrorText> : null}
    </div>
  );
}

function SelectField({
  label,
  registration,
  options,
  error,
}: {
  label: string;
  registration: UseFormRegisterReturn;
  options: { label: string; value: string }[];
  error?: string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>
      <select className={fieldClass(Boolean(error))} id={id} {...registration}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <ErrorText>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ children }: { children?: string }) {
  return (
    <p className="mt-2 text-sm font-semibold text-error" role="alert">
      {children}
    </p>
  );
}

function fieldClass(hasError: boolean) {
  return cn(
    "min-h-11 w-full border bg-background px-3 py-3 text-text-primary shadow-none transition focus:border-primary focus:ring-2 focus:ring-[#3d7468]/20",
    hasError ? "border-error" : "border-border",
  );
}

function capitalise(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function toOption(value: string) {
  return { label: value, value };
}
