import { AGENCY_SERVICES } from "@/data/projects";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mapittechnologies.com";

export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: "MapIt Technologies",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/mapit-logo.png`,
        },
        description:
          "MapIt Technologies designs and builds custom business websites, staff and customer portals, direct ordering systems, and online stores.",
        knowsAbout: [
          "Business Websites",
          "Staff and Customer Portals",
          "Direct Ordering Systems",
          "Online Stores",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "MapIt Technologies Services",
          itemListElement: AGENCY_SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "MapIt Technologies",
        description:
          "Business websites, staff and customer portals, direct ordering systems, and online stores built by MapIt Technologies.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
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
