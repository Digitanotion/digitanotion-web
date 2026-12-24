import Image from "next/image";
import { principles } from "@/modules/home/home-data";
import { Closing, LinkList, PageHero, Photo, RuledGrid, Section, TextLink, h2 } from "@/modules/site/ui";

const story = [
  {
    year: "2019",
    text: "Digitanotion starts in Southeastern Nigeria. Our founder had seen how heavily businesses there relied on foreign software and foreign talent, and wanted to change it.",
  },
  {
    year: "2023",
    text: "The company is formally incorporated as Digitanotion Limited, to build local products and train local people.",
  },
  {
    year: "2026",
    text: "The work is recognised with a Special Recognition Award at the 6th Eastern Nigeria Merit Awards in Awka.",
  },
  {
    year: "2035",
    text: "Where we are heading: to lead Africa in cybersecurity and digital innovation, and to be among its top ten developers of tech talent.",
  },
];

const problems = [
  { title: "Talent leaves", text: "The region's best tech minds look for work abroad. We train people here and help them find real experience here." },
  { title: "Software is imported", text: "Tools made elsewhere cost more and fit less. We build for the way businesses and schools here work." },
  { title: "Security is an afterthought", text: "Threats keep growing, and few organisations have their own security team. CyBouncer gives them one." },
  { title: "Technology goes unused", text: "People can't benefit from tools they don't understand. We keep things simple and teach as we go." },
];

const work = [
  { title: "Build", text: "Websites, mobile apps and business software, including Edgrid, our own platform for schools.", href: "/services/app-development" },
  { title: "Protect", text: "Security testing, monitoring and response through our cybersecurity team, CyBouncer.", href: "/services/cyber-security" },
  { title: "Train", text: "Hands-on tech courses at Digitanotion Academy, in Awka and online.", href: "/academy" },
  { title: "Community", text: "Cyber safety in schools, internships for graduates and innovation labs for students.", href: "/cysapafrica" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We build the technology, and the people behind it."
        image="/images/academy/life/gallery-6.webp"
        alt="The Digitanotion team standing together outside the office"
      >
        <p>
          Digitanotion is a Cybersecurity and Tech-innovation Center. We make software, protect
          businesses from cyber attacks and train people in the skills both jobs need.
        </p>
      </PageHero>

      <Section
        tone="mist"
        title="How we got here"
        intro="It began with one question: why should a region full of bright people have to import its technology?"
      >
        <ol className="reveal border-t-2 border-ink">
          {story.map((s) => (
            <li key={s.year} className="grid gap-x-8 gap-y-2 border-b border-ink/10 py-7 md:grid-cols-12">
              <h3 className="text-3xl font-semibold tracking-tight text-primary md:col-span-3 md:text-4xl">{s.year}</h3>
              <p className="max-w-prose text-lg leading-relaxed text-ink/75 md:col-span-9">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="The problems we chose to work on">
        <RuledGrid items={problems} />
      </Section>

      <Section
        tone="ink"
        title="Four rules decide how we work"
        intro="We call it our SASI promise. If a piece of work breaks one of these rules, it isn't finished."
      >
        <dl className="reveal grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.name}>
              <dt className="text-2xl font-semibold">
                <span className="text-flame">{p.name[0]}</span>
                {p.name.slice(1)}
              </dt>
              <dd className="mt-2 leading-relaxed text-white/70">{p.text}</dd>
            </div>
          ))}
        </dl>
        <figure className="reveal mt-16 border-t border-white/15 pt-10">
          <blockquote className="max-w-4xl text-2xl font-medium leading-snug text-balance md:text-4xl">
            &ldquo;To me value means a secure, sustainable fix to what&apos;s broken or needed,
            delivered seamlessly and affordably.&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-white/70">CEO, Digitanotion</figcaption>
        </figure>
      </Section>

      <Section title="What we do today">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo
            src="/images/home/tech6.webp"
            alt="Tech6Project participants in Digitanotion shirts during a group session"
            className="reveal aspect-[4/3] lg:aspect-auto"
          />
          <LinkList items={work} />
        </div>
      </Section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <Image
            src="/images/awards/6th-eastern-merit-awards-presentation.jpg"
            alt="Digitanotion receiving the Special Recognition Award at the 6th Eastern Nigeria Merit Awards in Awka"
            width={960}
            height={1280}
            sizes="(min-width: 1024px) 400px, 90vw"
            className="reveal aspect-[4/5] w-full max-w-sm rounded-3xl object-cover lg:col-span-5"
          />
          <div className="reveal lg:col-span-7">
            <h2 className={`${h2} text-ink`}>Recognised close to home</h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink/75">
              On 10 May 2026 Digitanotion received a Special Recognition Award at the 6th Eastern
              Nigeria Merit Awards, presented by the Nigeria Festival of Awards Magazine.
            </p>
            <TextLink href="/careers" className="mt-8 text-primary">
              Join the people doing this work
            </TextLink>
          </div>
        </div>
      </section>

      <Closing
        title="Have something to build, secure or learn?"
        action={{ label: "Start a project", href: "/start-a-project" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Tell us what you need and we&apos;ll tell you honestly how we can help.
      </Closing>
    </>
  );
}
