import ServicesPrograms from "../../modules/services/index";
export const metadata = {
  title:
    "Our Services: Software, Cybersecurity and Tech Training in Awka",
  description:
    "Website and app development, cybersecurity and tech training from Digitanotion in Awka, serving businesses and learners across Nigeria.",
  keywords: [
    "cybersecurity company Awka",
    "cybersecurity services Anambra",
    "network security Nigeria",
    "penetration testing Southeast Nigeria",
    "data protection Awka",
    "ethical hacking services",
    "cyber security consulting Anambra",
    "information security Nigeria",
    "vulnerability assessment",
    "security audit Awka",
    "malware protection",
    "firewall installation Anambra",
    "incident response Nigeria",
    "security awareness training",
    "GDPR compliance Nigeria",
  ],
  openGraph: {
    title: "Digitanotion Services",
    description:
      "Software, cybersecurity and tech training from Awka, Nigeria",
    url: "https://www.digitanotion.com.ng/services",
    images: [
      {
        url: "https://www.digitanotion.com.ng/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Digitanotion Cybersecurity Services",
      },
    ],
  },
  // Add canonical URL for each service
  alternates: {
    canonical: "https://www.digitanotion.com.ng/services",
  },
};

export default function Page() {
  return <ServicesPrograms />;
}
