"use client";

import { ArrowUpRight, Check, CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { z } from "zod";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { services as serviceCatalog } from "@/data/services";

const serviceOptions = [
  ...serviceCatalog.map((s) => s.title),
  "Full Integrated Growth Retainer",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid work email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+\d\s().-]{7,25}$/,
      "Please enter a valid phone or WhatsApp number."
    ),
  company: z.string().trim().max(160).optional(),
  services: z
    .array(z.string().trim().min(1))
    .min(1, "Please select at least one service you are interested in."),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Please share a few details about your goals (min 10 characters)."
    ),
});

type ContactFormValues = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface ConnectFormProps {
  heading?: string;
  subtext?: string;
}

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  services: [],
  message: "",
};

export function ConnectForm({
  heading = "Start a conversation",
  subtext = "Share your contact details, required services, and goals. A partner responds within one business day.",
}: ConnectFormProps) {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const toggleService = (serviceTitle: string) => {
    setValues((prev) => {
      const exists = prev.services.includes(serviceTitle);
      const nextServices = exists
        ? prev.services.filter((s) => s !== serviceTitle)
        : [...prev.services, serviceTitle];
      return { ...prev, services: nextServices };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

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
            "Unable to submit right now. Please write directly to info@westmountsolutions.co."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message ??
          "Thank you. Your inquiry has been received for partner review."
      );
      setValues(initialValues);
    } catch {
      setStatus("error");
      setServerMessage(
        "Network interruption. Please email info@westmountsolutions.co or call +91 93153 98995."
      );
    }
  };

  const inputBase =
    "w-full rounded-[10px] border border-line bg-ink/85 px-4 py-3 text-sm text-ivory placeholder:text-mist/50 transition-colors duration-200 focus:border-cyan focus:outline-none";

  return (
    <div className="glass-card !transform-none p-7 sm:p-10">
      <div className="mb-8 border-b border-line pb-6">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
          Direct Inquiry
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ivory sm:text-3xl">
          {heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{subtext}</p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="space-y-3 rounded-[10px] border border-cyan/40 bg-ink/80 p-6"
        >
          <div className="flex items-center gap-3 text-ivory">
            <CheckCircle2 className="h-5 w-5 text-cyan" aria-hidden="true" />
            <span className="font-display text-xl font-semibold">
              Inquiry Received
            </span>
          </div>
          <p className="text-sm leading-relaxed text-mist">{serverMessage}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="pt-2 text-xs font-semibold uppercase tracking-wider text-cyan hover:text-ivory"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Name & Work Email */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="connect-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
              >
                Full Name <span className="text-cyan">*</span>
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
                <p className="mt-1.5 text-xs text-cyan">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="connect-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
              >
                Work Email <span className="text-cyan">*</span>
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
                <p className="mt-1.5 text-xs text-cyan">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Phone Number & Company */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="connect-phone"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
              >
                Phone / WhatsApp <span className="text-cyan">*</span>
              </label>
              <input
                id="connect-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) =>
                  setValues((v) => ({ ...v, phone: e.target.value }))
                }
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(errors.phone)}
                className={inputBase}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-cyan">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="connect-company"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
              >
                Company / Website
              </label>
              <input
                id="connect-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={values.company ?? ""}
                onChange={(e) =>
                  setValues((v) => ({ ...v, company: e.target.value }))
                }
                placeholder="Company name or URL (optional)"
                className={inputBase}
              />
            </div>
          </div>

          {/* Services Selection */}
          <fieldset>
            <legend className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-ivory/90">
              Services You&apos;re Looking For{" "}
              <span className="text-cyan">*</span>
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {serviceOptions.map((serviceTitle) => {
                const selected = values.services.includes(serviceTitle);
                return (
                  <button
                    key={serviceTitle}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleService(serviceTitle)}
                    className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-[10px] border px-3.5 py-2.5 text-left text-xs font-medium transition-all duration-200 ${
                      selected
                        ? "border-cyan/70 bg-cyan/[0.14] text-ivory shadow-[0_0_20px_-8px_rgba(60,203,240,0.45)]"
                        : "border-line bg-ink/70 text-mist hover:border-cyan/40 hover:text-ivory"
                    }`}
                  >
                    <span className="leading-snug">{serviceTitle}</span>
                    <span
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border transition-colors ${
                        selected
                          ? "border-cyan bg-cyan text-ink"
                          : "border-mist/40 bg-transparent text-transparent"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.services && (
              <p className="mt-2 text-xs text-cyan">{errors.services}</p>
            )}
          </fieldset>

          {/* Project Goals / Details */}
          <div>
            <label
              htmlFor="connect-message"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
            >
              Project Details &amp; Goals <span className="text-cyan">*</span>
            </label>
            <textarea
              id="connect-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={(e) =>
                setValues((v) => ({ ...v, message: e.target.value }))
              }
              placeholder="Outline your current stage, growth objectives, budget range, and target timeline."
              aria-invalid={Boolean(errors.message)}
              className={inputBase}
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-cyan">{errors.message}</p>
            )}
          </div>

          {status === "error" && serverMessage && (
            <p
              role="alert"
              className="rounded-[10px] border border-cyan/40 bg-ink/80 px-4 py-3 text-xs text-cyan"
            >
              {serverMessage}
            </p>
          )}

          <div className="pt-1">
            <MagneticButton
              type="submit"
              variant="primary"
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
