import { siteConfig } from "@/data/site";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NAVAAN",
    legalName: siteConfig.usRegistration.entityName,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description: `${siteConfig.description} Registered in the USA.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.usRegistration.address,
      addressRegion: siteConfig.usRegistration.state,
      addressCountry: "US",
    },
    areaServed: "Worldwide",
    sameAs: [
      siteConfig.socials.linkedin,
      siteConfig.socials.instagram,
      siteConfig.calendlyUrl,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
