"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { z } from "zod";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid work email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please provide a brief subject for your inquiry."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your goals (min 10 characters)."),
});

type ContactFormValues = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface ConnectFormProps {
  heading?: string;
  subtext?: string;
}

export function ConnectForm({
  heading = "Start a conversation",
  subtext = "Share your growth priorities, timeline, and current channels. A partner responds within one business day.",
}: ConnectFormProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setServerMessage("");

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!res.ok || !payload.ok) {
        setStatus("error");
        setServerMessage(
          payload.message ??
            "Unable to submit right now. Please write directly to hello@navaan.co."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message ??
          "Thank you. Your inquiry has been logged for partner review."
      );
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setServerMessage(
        "Network interruption. Please email hello@navaan.co or book directly via Calendly."
      );
    }
  };

  const inputBase =
    "w-full rounded-[2px] border border-line bg-ink/85 px-4 py-3 text-sm text-ivory placeholder:text-mist/50 transition-colors duration-300 focus:border-gold-light focus:outline-none";

  return (
    <div className="rounded-[2px] border border-line bg-midnight p-7 sm:p-10">
      <div className="mb-8 border-b border-line pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
          Direct Inquiry
        </p>
        <h3 className="mt-2 font-display text-3xl font-medium text-ivory">
          {heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{subtext}</p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="rounded-[2px] border border-gold/40 bg-ink/80 p-6 space-y-3"
        >
          <div className="flex items-center gap-3 text-ivory">
            <CheckCircle2 className="h-5 w-5 text-gold" aria-hidden="true" />
            <span className="font-display text-2xl font-medium">
              Inquiry Received
            </span>
          </div>
          <p className="text-sm leading-relaxed text-mist">{serverMessage}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="pt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-light hover:text-ivory"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="connect-name"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
              >
                Name
              </label>
              <input
                id="connect-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) =>
                  setValues((v) => ({ ...v, name: e.target.value }))
                }
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                className={inputBase}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-gold-light">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="connect-email"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
              >
                Email
              </label>
              <input
                id="connect-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) =>
                  setValues((v) => ({ ...v, email: e.target.value }))
                }
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                className={inputBase}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-gold-light">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="connect-subject"
              className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
            >
              Subject
            </label>
            <input
              id="connect-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={(e) =>
                setValues((v) => ({ ...v, subject: e.target.value }))
              }
              placeholder="e.g. Brand Strategy, Performance Growth, Website Rebuild"
              aria-invalid={Boolean(errors.subject)}
              className={inputBase}
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs text-gold-light">{errors.subject}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="connect-message"
              className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90"
            >
              Message
            </label>
            <textarea
              id="connect-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(e) =>
                setValues((v) => ({ ...v, message: e.target.value }))
              }
              placeholder="Outline your current stage, growth objectives, and target timeline."
              aria-invalid={Boolean(errors.message)}
              className={inputBase}
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-gold-light">{errors.message}</p>
            )}
          </div>

          {status === "error" && serverMessage && (
            <p
              role="alert"
              className="rounded-[2px] border border-gold/40 bg-ink/80 px-4 py-3 text-xs text-gold-light"
            >
              {serverMessage}
            </p>
          )}

          <div className="pt-2">
            <MagneticButton
              type="submit"
              variant="gold"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Sending Brief..." : "Submit Inquiry"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </form>
      )}
    </div>
  );
}
