import { ORG_ID, SITE_URL, contact } from "@/modules/home/site";
import { allCourses } from "@/modules/academy/courses";

const url = `${SITE_URL}/academy`;
const title = "Tech Courses in Awka, Nigeria | Digitanotion Academy";
const description =
  "Hands-on courses in web and app development, cybersecurity, data analysis and product design. Learn in Awka or online, and pay step by step.";

export const academyMetadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Digitanotion Academy",
    locale: "en_NG",
    type: "website",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    site: "@digitanotion",
    images: ["/twitter-image.png"],
  },
};

export const academyStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${url}#organization`,
      name: "Digitanotion Academy",
      description,
      url,
      telephone: contact.phone,
      email: contact.email,
      parentOrganization: { "@id": ORG_ID },
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.street,
        addressLocality: contact.city,
        addressRegion: contact.state,
        addressCountry: "NG",
      },
    },
    {
      "@type": "ItemList",
      name: "Digitanotion Academy courses",
      itemListElement: allCourses.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}${c.href}`,
        name: c.name,
      })),
    },
  ],
};
