import crypto from "node:crypto";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { AdminLoginPanel } from "@/components/admin/AdminLoginPanel";
import { UsaBadge } from "@/components/ui/UsaBadge";
import { buildPageMetadata } from "@/lib/seo";
import { isSanityConfigured, sanityEnv } from "@/sanity/env";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Login",
  description:
    "Authorized administration login for WestMount Solutions editorial and CMS operations.",
  path: "/admin",
  noIndex: true,
});

async function AdminAuthContent() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("westmount_admin_session")?.value;

  let initialAuthenticated = false;
  const configuredId = process.env.ADMIN_LOGIN_ID;
  const configuredPass = process.env.ADMIN_PASSWORD;

  if (sessionToken && configuredId && configuredPass) {
    const secret =
      process.env.ADMIN_SESSION_SECRET ?? `${configuredId}:${configuredPass}`;
    const expected = crypto
      .createHmac("sha256", secret)
      .update(configuredId)
      .digest("hex");
    if (sessionToken.length === expected.length) {
      initialAuthenticated = crypto.timingSafeEqual(
        Buffer.from(sessionToken),
        Buffer.from(expected)
      );
    }
  }

  return (
    <AdminLoginPanel
      initialAuthenticated={initialAuthenticated}
      sanityConfigured={isSanityConfigured()}
      sanityDataset={sanityEnv.dataset}
    />
  );
}

export default function AdminPage() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(50% 55% at 78% 35%, rgba(43, 125, 240, 0.26), transparent 70%), linear-gradient(160deg, #070D26 0%, #0A1333 55%, #0C1A4A 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="bg-fine-grid pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          WebkitMaskImage:
            "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
          maskImage: "radial-gradient(70% 70% at 60% 45%, #000, transparent)",
        }}
      />

      <div className="mx-auto w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)]">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <UsaBadge className="mb-7" />
            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ivory sm:text-5xl">
              WestMount Solutions Admin Portal
            </h1>
            <p className="mt-5 text-base leading-relaxed text-mist">
              Secure entry for leadership and editorial administrators to manage
              Sanity CMS blog publishing and environment connectivity.
            </p>
            <div className="mt-8 rounded-[12px] border border-line bg-navy/50 p-5 text-xs leading-relaxed text-mist">
              <p className="font-semibold uppercase tracking-wider text-cyan">
                Environment Setup
              </p>
              <p className="mt-2">
                Configure <code>ADMIN_LOGIN_ID</code>,{" "}
                <code>ADMIN_PASSWORD</code>, and{" "}
                <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> inside{" "}
                <code>.env.local</code> (see <code>.env.example</code>).
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="glass-card p-10 text-sm text-mist">
                  Loading portal...
                </div>
              }
            >
              <AdminAuthContent />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
