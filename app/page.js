import HomePage from "@/modules/home";
import Festive from "@/modules/home/Festive";
import { productsJsonLd } from "@/modules/home/products-data";
import { faqs } from "@/modules/home/home-data";
import { ORG_ID, SITE_URL } from "@/modules/home/site";
import StructuredData from "@/components/StructuredData";

const title = "Digitanotion | Cybersecurity & Tech Innovation Center in Nigeria";
const description =
  "Cybersecurity and tech innovation center in Awka, Nigeria. Website, app and software development, ethical hacking, cybersecurity operations and a tech academy.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Digitanotion",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@digitanotion",
    site: "@digitanotion",
  },
  other: {
    "geo.region": "NG-AN",
    "geo.placename": "Awka",
    "geo.position": "6.210838;7.071666",
    ICBM: "6.210838, 7.071666",
  },
};

const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Digitanotion",
      alternateName: "Digitanotion Limited",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-NG",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": ORG_ID },
      primaryImageOfPage: `${SITE_URL}/images/home/team.webp`,
      inLanguage: "en-NG",
    },
    productsJsonLd,
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

// Rebuilt hourly so the greetings come and go on their own dates.
export const revalidate = 3600;

/** 20 December to 6 January, Nigerian time, every year. */
function isFestive() {
  const [month, day] = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Lagos",
    month: "numeric",
    day: "numeric",
  })
    .format(new Date())
    .split("/")
    .map(Number);
  return (month === 12 && day >= 20) || (month === 1 && day <= 6);
}

export default function Home() {
  return (
    <>
      <StructuredData data={homepageSchema} />
      {isFestive() && <Festive />}
      <HomePage />
    </>
  );
}
