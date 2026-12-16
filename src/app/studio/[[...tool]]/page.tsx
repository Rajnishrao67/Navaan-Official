import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { StudioClient } from "./StudioClient";

export const metadata: Metadata = {
  title: "Editorial Studio | WestMount Solutions",
  referrer: "origin-when-cross-origin",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

async function StudioGate() {
  await connection();
  return <StudioClient />;
}

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ink font-sans text-sm text-mist">
          Loading WestMount Solutions Studio...
        </div>
      }
    >
      <StudioGate />
    </Suspense>
  );
}
