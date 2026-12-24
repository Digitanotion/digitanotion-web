// Single source for the homepage Products section and its structured data.
// Edgrid is Digitanotion's own product; the rest were built for clients.

import { ORG_ID, SITE_URL } from "./site";

const ORG = { "@id": ORG_ID };

export const edgrid = {
  name: "Edgrid",
  url: "https://edgrid.net",
  startUrl: "https://edgrid.net/get-started",
  logo: "/images/products/edgrid-logo.webp",
  preview: "/images/products/edgrid-preview.webp",
  headline:
    "A SaaS platform that helps schools build their website and portal and go live in under 10 minutes.",
  summary:
    "No coding, no drag and drop: just answer a few questions from Edra, Edgrid's assistant, and your website is live and ready to share with parents, free of charge.",
  features: [
    {
      title: "Results & report cards",
      text: "Parents check results online with a PIN. Report cards in Nigerian, British or French style, with a QR code to verify them.",
    },
    {
      title: "School fees online",
      text: "Each family gets a bill and pays online, straight into the school's bank account. Edgrid never holds your money.",
    },
    {
      title: "Admissions",
      text: "Applications, application fees, entrance exams, offers and enrolment, all handled online.",
    },
    {
      title: "Daily attendance",
      text: "Teachers mark the register from their phones, and parents hear the same day if a child is absent or late.",
    },
    {
      title: "Homework",
      text: "Set homework and holiday work, let parents hand it in from their phones, then mark it online.",
    },
    {
      title: "Parent portal",
      text: "Results, attendance, fee bills, homework, calendar and news in one place, with no passwords to forget.",
    },
    {
      title: "Finance & reports",
      text: "Money in, money out and your balance at a glance, with statements ready for your accountant.",
    },
    {
      title: "Found by parents",
      text: "A free listing in Edgrid's directory of schools across Africa, pages built for Google, and one-tap WhatsApp chat.",
    },
  ],
};

// Most downloaded first (Google Play, December 2026).
export const clientProducts = [
  {
    name: "Moonlight",
    kind: "Livestream app",
    summary:
      "Watch live shows, chat, join clubs from around the world and earn from gifts.",
    meta: "100K+ downloads · ★ 5.0",
    logo: "/images/products/moonlight-logo.webp",
    url: "https://play.google.com/store/apps/details?id=com.app.moonlightstream",
    category: "MobileApplication",
    os: "Android",
  },
  {
    name: "Eagle",
    kind: "Social app",
    summary:
      "Post, chat, call, go live and join communities, and support creators with gifts they can cash out.",
    meta: "1K+ downloads on Google Play",
    logo: "/images/products/eagle-logo.webp",
    url: "https://play.google.com/store/apps/details?id=com.eagle.social",
    site: "https://eaglelegacyservices.com",
    category: "SocialNetworkingApplication",
    os: "Android",
  },
  {
    name: "QrKloud",
    kind: "Smart QR codes",
    summary:
      "Create, share and track QR codes for business: dynamic links, digital business cards, forms, events and product verification.",
    meta: "New on Google Play",
    logo: "/images/products/qrkloud-logo.webp",
    url: "https://play.google.com/store/apps/details?id=io.qrkloud.app",
    category: "BusinessApplication",
    os: "Android",
  },
  {
    name: "Gaijinmall",
    kind: "Online marketplace",
    summary:
      "Buy and sell anything in Japan, from cars and property to jobs and services.",
    meta: "Live in Japan",
    logo: "/images/products/gaijinmall-logo.webp",
    url: "https://gaijinmall.com",
    category: "WebApplication",
    os: "Web",
  },
];

/** schema.org ItemList for the homepage @graph. */
export const productsJsonLd = {
  "@type": "ItemList",
  name: "Software built by Digitanotion",
  description:
    "Edgrid, Digitanotion's own school website and management platform for Africa, and products Digitanotion has built for clients.",
  itemListElement: [
    {
      "@type": "SoftwareApplication",
      position: 1,
      name: edgrid.name,
      url: edgrid.url,
      image: `${SITE_URL}${edgrid.preview}`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web, Android, iOS",
      description:
        "Edgrid gives African schools a free website and school portal in under 10 minutes, with online results and report cards, school fees paid straight to the school's bank, admissions, attendance, homework, a parent portal and finance reports.",
      featureList: edgrid.features.map((f) => `${f.title}: ${f.text}`),
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NGN",
        description: "Free to build and publish a school website.",
      },
      creator: ORG,
      publisher: ORG,
    },
    ...clientProducts.map((p, i) => ({
      "@type": "SoftwareApplication",
      position: i + 2,
      name: p.name,
      url: p.url,
      applicationCategory: p.category,
      operatingSystem: p.os,
      description: p.summary,
      ...(p.site && { sameAs: p.site }),
      creator: ORG,
    })),
  ],
};
