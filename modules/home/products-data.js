// Single source for the homepage Products section and its structured data.
// Edgrid is Digitanotion's own product; the rest were built for clients.

const ORG = { "@id": "https://digitanotion.com.ng#organization" };

export const edgrid = {
  name: "Edgrid",
  url: "https://edgrid.net",
  logo: "/images/products/edgrid-logo.webp",
  preview: "/images/products/edgrid-preview.webp",
  tagline: "Run your whole school online",
  summary:
    "Edgrid gives African schools a free, professional website in under ten minutes, then handles the work that comes every term: results, school fees, admissions and attendance.",
  features: [
    "Free school website",
    "Online results & report cards",
    "School fees, paid online",
    "Admissions & attendance",
  ],
};

export const clientProducts = [
  {
    name: "QrKloud",
    kind: "Smart QR codes",
    summary:
      "Create, share and track QR codes for business: dynamic links, digital business cards, forms, events and product verification.",
    meta: "New on Google Play",
    logo: "/images/products/qrkloud-logo.webp",
    url: "https://play.google.com/store/apps/details?id=io.qrkloud.app",
    linkLabel: "Get it on Google Play",
    accent: "hover:border-sky-500/50",
    category: "BusinessApplication",
    os: "Android",
  },
  {
    name: "Moonlight",
    kind: "Livestream app",
    summary:
      "Watch live shows, chat, join clubs from around the world and earn from gifts.",
    meta: "100K+ downloads · ★ 5.0",
    logo: "/images/products/moonlight-logo.webp",
    url: "https://play.google.com/store/apps/details?id=com.app.moonlightstream",
    linkLabel: "Get it on Google Play",
    accent: "hover:border-fuchsia-500/50",
    category: "MobileApplication",
    os: "Android",
    rating: { value: "5.0", count: "154" },
  },
  {
    name: "Gaijinmall",
    kind: "Online marketplace",
    summary:
      "Buy and sell anything in Japan, from cars and property to jobs and services.",
    meta: "Live in Japan",
    logo: "/images/products/gaijinmall-logo.webp",
    url: "https://gaijinmall.com",
    linkLabel: "Visit gaijinmall.com",
    accent: "hover:border-blue-500/50",
    category: "WebApplication",
    os: "Web",
  },
];

/** schema.org ItemList for the homepage @graph. */
export const productsJsonLd = {
  "@type": "ItemList",
  name: "Software built by Digitanotion",
  description:
    "Edgrid, Digitanotion's own school management platform for Africa, and products Digitanotion has built for clients.",
  itemListElement: [
    {
      "@type": "SoftwareApplication",
      position: 1,
      name: edgrid.name,
      url: edgrid.url,
      image: `https://digitanotion.com.ng${edgrid.preview}`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "Free school websites, online results and report cards, school fees, admissions and attendance for schools across Africa.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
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
      creator: ORG,
      ...(p.rating && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: p.rating.value,
          ratingCount: p.rating.count,
        },
      }),
    })),
  ],
};
