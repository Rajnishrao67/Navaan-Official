import { siteConfig } from "@/data/site";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.siteUrl}/#organization`,
        name: "WestMount Solutions",
        legalName: siteConfig.usRegistration.entityName,
        url: siteConfig.siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.siteUrl}/icon-512x512.png`,
          width: 512,
          height: 512,
        },
        email: siteConfig.email,
        telephone: siteConfig.phone,
        description: `${siteConfig.description} Registered in the USA.`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "K-27, Kalkaji",
          addressLocality: "New Delhi",
          postalCode: "110019",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phone,
            email: siteConfig.email,
            contactType: "sales",
            areaServed: "Worldwide",
            availableLanguage: ["English"],
          },
        ],
        areaServed: "Worldwide",
        sameAs: [
          siteConfig.socials.linkedin,
          siteConfig.socials.instagram,
          siteConfig.calendlyUrl,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: "WestMount Solutions",
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.siteUrl}/#organization`,
        },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
