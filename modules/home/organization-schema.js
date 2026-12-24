// schema.org description of the company, included on every page.
import { ORG_ID, SITE_URL, contact, socials } from "./site";

const areaServed = [
  { "@type": "City", name: "Awka" },
  { "@type": "State", name: "Anambra" },
  { "@type": "Country", name: "Nigeria" },
  { "@type": "Continent", name: "Africa" },
];

const service = (name, path, description) => ({
  "@type": "Offer",
  itemOffered: {
    "@type": "Service",
    name,
    url: `${SITE_URL}${path}`,
    description,
    provider: { "@id": ORG_ID },
    areaServed,
  },
});

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService", "EducationalOrganization"],
  "@id": ORG_ID,
  name: "Digitanotion",
  legalName: "Digitanotion Limited",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/images/home/team.webp`,
  slogan: "Building digital and people infrastructure",
  description:
    "Cybersecurity and tech innovation center in Awka, Nigeria. Digitanotion builds websites, apps and software, protects businesses from cyber attacks, and trains people in tech skills at Digitanotion Academy.",
  foundingDate: "2019",
  founder: { "@type": "Person", name: "Divine Ezelibe", jobTitle: "Founder and CEO" },
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    addressLocality: "Awka",
    addressRegion: "Anambra",
    postalCode: "420211",
    addressCountry: "NG",
  },
  geo: { "@type": "GeoCoordinates", latitude: 6.210838, longitude: 7.071666 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "16:00",
  },
  priceRange: "₦₦",
  areaServed,
  award: "Special Recognition Award, 6th Eastern Nigeria Merit Awards, 10 May 2026",
  knowsAbout: [
    "Website development",
    "Mobile app development",
    "Software development",
    "Product design",
    "Cybersecurity",
    "Penetration testing",
    "Ethical hacking",
    "Cybersecurity operations",
    "Data analysis",
    "Tech training",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digitanotion services",
    itemListElement: [
      service("App and web development", "/services/app-development", "Custom websites, web apps and mobile apps for Android and iOS."),
      service("Software development", "/services/software-development", "Business software for stock, bookings, payments, records and other daily operations."),
      service("Product design", "/services/product-design", "UI and UX design for websites, apps and software."),
      service("Managed cybersecurity (CyBouncer)", "/services/cybouncer", "Security monitoring, vulnerability management, backups and incident response."),
      service("Tech training (Digitanotion Academy)", "/academy", "Courses in computing, web and app development, cybersecurity, data analysis and product design."),
      service("Co-working space", "/workspace", "Shared desks, special desks and a 35-seat room in Awka."),
    ],
  },
  sameAs: socials.map((s) => s.href),
};
