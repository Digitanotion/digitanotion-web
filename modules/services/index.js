import Link from "next/link";
import { Closing, PageHero, Photo, TextLink, h2, primary, wrap } from "@/modules/site/ui";

const parts = [
  {
    title: "Build",
    text: "Tell us how your business works and we design, build and launch the software to run it.",
    image: "/images/home/team.webp",
    alt: "The Digitanotion team in branded shirts",
    links: [
      ["App and web development", "/services/app-development"],
      ["Business software", "/services/software-development"],
      ["Product design", "/services/product-design"],
    ],
  },
  {
    title: "Protect",
    text: "Our security team, CyBouncer, finds the weak spots in your systems and keeps watch over them.",
    image: "/images/academy/life/gallery-5.webp",
    alt: "An instructor teaching a live cybersecurity class at Digitanotion",
    links: [
      ["Security services", "/services/cyber-security"],
      ["CyBouncer plans", "/services/cybouncer"],
      ["Ask for a security check", "/services/cyber-security/contact"],
    ],
  },
  {
    title: "Train",
    text: "Courses for people starting out, changing career or sharpening the skills they have.",
    image: "/images/academy/life/gallery-2.webp",
    alt: "Students working together around laptops",
    links: [
      ["Digitanotion Academy", "/academy"],
      ["Innovation Labs for schools", "/dils"],
      ["Tech6Project internship", "/tech6project"],
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Software, security and skills, from one team."
        actions={
          <>
            <Link href="/start-a-project" className={primary}>
              Start a project
            </Link>
            <TextLink href="/contact">Ask us a question</TextLink>
          </>
        }
      >
        <p>
          The people who build your software work beside the people who protect it. That means fewer
          suppliers to manage and fewer gaps between them.
        </p>
      </PageHero>
      <div className="bg-white pb-8">
        {parts.map((p, i) => (
          <section
            key={p.title}
            aria-labelledby={`part-${i}`}
            className={`${wrap} reveal grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14`}
          >
            <Photo src={p.image} alt={p.alt} className={`aspect-[4/3] ${i % 2 ? "lg:order-2" : ""}`} />
            <div>
              <h2 id={`part-${i}`} className={`${h2} text-primary`}>
                {p.title}
              </h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/75">{p.text}</p>
              <ul className="mt-8 flex flex-col items-start gap-5 text-lg text-ink">
                {p.links.map(([label, href]) => (
                  <li key={href}>
                    <TextLink href={href}>{label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <Closing
        title="Tell us what you need."
        action={{ label: "Start a project", href: "/start-a-project" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        A few questions are enough for us to suggest a way forward.
      </Closing>
    </>
  );
}
