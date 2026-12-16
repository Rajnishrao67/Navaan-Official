"use client";

import { ArrowRight, CheckCircle2, Lock, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { z } from "zod";
import { MagneticButton } from "@/components/ui/MagneticButton";

const clientLoginSchema = z.object({
  loginId: z.string().trim().min(3, "Enter your Admin Login ID."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

interface AdminLoginPanelProps {
  initialAuthenticated: boolean;
  sanityConfigured: boolean;
  sanityDataset: string;
}

export function AdminLoginPanel({
  initialAuthenticated,
  sanityConfigured,
  sanityDataset,
}: AdminLoginPanelProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const parsed = clientLoginSchema.safeParse({ loginId, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your credentials.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message ?? "Unable to sign in.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
    } catch {
      setError("Network error while verifying credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
  };

  if (authenticated) {
    return (
      <div className="glass-card !transform-none space-y-6 p-8 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-cyan" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-ivory">
              Admin Session Active
            </h2>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-[10px] border border-line px-4 py-2 text-xs font-semibold uppercase tracking-wider text-mist transition-colors hover:border-cyan/50 hover:text-ivory"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-[10px] border border-line bg-ink/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan">
              Sanity CMS Status
            </p>
            <p className="mt-2 text-sm text-ivory">
              {sanityConfigured
                ? `Connected (dataset: ${sanityDataset})`
                : "Awaiting Project ID in .env.local"}
            </p>
          </div>
          <div className="rounded-[10px] border border-line bg-ink/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan">
              Editorial Publication
            </p>
            <Link
              href="/blog"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ivory hover:text-cyan"
            >
              Open WestMount Solutions Journal
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="rounded-[10px] border border-cyan/30 bg-ink/80 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan">
            Sanity CMS &amp; Editorial Studio
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-mist">
            Write, edit, and publish blog articles, authors, and categories
            directly inside your embedded Sanity Studio or manage project{" "}
            <code>kkbgjb6v</code>.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-brand-gradient px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_-10px_rgba(26,63,209,0.8)] transition-all hover:brightness-110"
            >
              Open Editorial Studio (/studio)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href="https://www.sanity.io/manage/project/kkbgjb6v"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan hover:text-ivory"
            >
              Open Sanity Manage (kkbgjb6v)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card !transform-none p-8 sm:p-10">
      <div className="mb-7 border-b border-line pb-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Authorized Access Only</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
          Login to Admin
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          Sign in with your WestMount Solutions Admin ID to manage editorial Sanity CMS
          configuration and publication status.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="admin-login-id"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
          >
            Admin Login ID
          </label>
          <input
            id="admin-login-id"
            name="loginId"
            type="text"
            autoComplete="username"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            placeholder="admin@westmountsolutions.co"
            className="w-full rounded-[10px] border border-line bg-ink/85 px-4 py-3 text-sm text-ivory placeholder:text-mist/50 focus:border-cyan focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ivory/90"
          >
            Password
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full rounded-[10px] border border-line bg-ink/85 px-4 py-3 text-sm text-ivory placeholder:text-mist/50 focus:border-cyan focus:outline-none"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-[10px] border border-cyan/40 bg-ink/85 px-4 py-3 text-xs text-cyan"
          >
            {error}
          </p>
        )}

        <MagneticButton
          type="submit"
          variant="primary"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? "Verifying..." : "Login to Admin"}
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </form>
    </div>
  );
}
