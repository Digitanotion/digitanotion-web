import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { Closing, PageHero, RuledGrid, Section, ServiceSchema, TextLink, focus, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const work = [
  { title: "Amcec Health", text: "A health blog.", href: "https://www.amcechealth.com/", image: "/projects/amcec.png" },
  { title: "Home of Victory", text: "An online faith community.", href: "https://homeofvictory.com/", image: "/projects/homeofvictory.png" },
  { title: "Nursiscope", text: "A healthcare consulting firm.", href: "https://nursiscope.com/", image: "/projects/nursiscope.png" },
];

const offer = [
  { title: "Research", text: "We talk to the people who will use your product and find out what gets in their way." },
  { title: "Wireframes", text: "Simple outlines of every screen, so we agree on the journey before the colours." },
  { title: "Prototypes", text: "A version you can click through and test with real people before anything is built." },
  { title: "Design systems", text: "Colours, type and components your developers can reuse as the product grows." },
];

export default function ProductDesignPage() {
  return (
    <>
      <ServiceSchema name="Product design (UI/UX)" description="User research, wireframes, prototypes and design systems for websites, apps and software." path="/services/product-design" />
      <PageHero
        title="Design people understand without being told."
        photo={photos.sharing}
        crumb={{ href: "/services", label: "All services" }}
        actions={
          <>
            <Link href="/start-a-project?need=design" className={primary}>
              Start a design project
            </Link>
            <TextLink href="/academy/product-design">Learn product design</TextLink>
          </>
        }
      >
        <p>We design the screens and journeys for websites, apps and business software, and test them before a line of code is written.</p>
      </PageHero>
      <Section tone="mist" title="What you get">
        <RuledGrid items={offer} />
      </Section>
      <Section title="Past work">
        <ul className="grid gap-10 md:grid-cols-3">
          {work.map((w) => (
            <li key={w.title} className="reveal">
              <a href={w.href} target="_blank" rel="noopener" className={`group block ${focus}`}>
                <span className="relative block aspect-[2/1] overflow-hidden rounded-2xl border border-ink/10 bg-mist">
                  <Image src={w.image} alt={`The ${w.title} website`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
                </span>
                <span className="mt-4 flex items-center gap-2 text-xl font-semibold text-ink transition-colors group-hover:text-primary">
                  {w.title}
                  <FiArrowUpRight aria-hidden="true" className="text-ink/40" />
                </span>
                <span className="text-ink/70">{w.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <Closing
        title="Have an idea on paper?"
        action={{ label: "Start a design project", href: "/start-a-project?need=design" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Send it over. We&apos;ll help you turn it into something people can try.
      </Closing>
    </>
  );
}
