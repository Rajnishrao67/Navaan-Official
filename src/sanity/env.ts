export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "kkbgjb6v",
  organizationId:
    process.env.NEXT_PUBLIC_SANITY_ORGANIZATION_ID || "oaunn52g9",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
  readToken: process.env.SANITY_API_READ_TOKEN ?? "",
} as const;

export function isSanityConfigured(): boolean {
  return Boolean(
    sanityEnv.projectId &&
      /^[a-z0-9-]+$/.test(sanityEnv.projectId) &&
      sanityEnv.dataset
  );
}
