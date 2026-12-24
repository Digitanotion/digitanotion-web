import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiPlus } from "react-icons/fi";
import { Photo, TextLink, button, focus, outline, primary, wrap } from "@/modules/site/ui";
import Capstone from "@/modules/academy/Capstone";
import { photos } from "@/modules/site/photos";
import ChapterNav from "./ChapterNav";
import Hero from "./Hero";
import { clientProducts, edgrid } from "./products-data";
import { PORTAL_URL, contact, pillars } from "./site";
import {
  buildServices,
  coursePaths,
  faqs,
  principles,
  programmes,
  protectSteps,
} from "./home-data";

/** Every chapter opens the same way: its name, a promise, then the detail. */
function ChapterHeading({ id, title, children, dark }) {
  const { name } = pillars.find((p) => p.id === id);
  return (
    <header className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
      <h2
        id={`${id}-heading`}
        className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl lg:col-span-7 lg:text-6xl"
      >
        <span className={dark ? "text-flame" : "text-primary"}>{name}.</span> {title}
      </h2>
      <p
        className={`max-w-prose text-lg leading-relaxed lg:col-span-5 ${
          dark ? "text-white/75" : "text-ink/75"
        }`}
      >
        {children}
      </p>
    </header>
  );
}

/** The line that carries the reader from one chapter into the next. */
function Handoff({ to, children, dark }) {
  const { name } = pillars.find((p) => p.id === to);
  return (
    <p
      className={`reveal mt-14 border-t pt-8 lg:mt-20 text-xl md:text-2xl ${
        dark ? "border-white/15 text-white/75" : "border-ink/10 text-ink/75"
      }`}
    >
      {children}{" "}
      <a
        href={`#${to}`}
        className={`font-semibold underline decoration-2 underline-offset-8 ${focus} ${
          dark ? "text-white decoration-flame" : "text-ink decoration-primary"
        }`}
      >
        {name}
      </a>
    </p>
  );
}

const infrastructure = [
  {
    name: "Digital",
    text: "The websites, apps and security that businesses and schools depend on every day.",
    photo: photos.atWork,
  },
  {
    name: "People",
    text: "The skills and opportunities people need to create, run and protect that technology.",
    photo: photos.listening,
  },
];

/** The company mantra, and what each half of it means. */
function Mantra() {
  return (
    <section aria-labelledby="mantra-heading" className="bg-ink py-20 text-white lg:py-32">
      <div className={wrap}>
        <h2
          id="mantra-heading"
          className="reveal text-[11vw] md:text-[clamp(4rem,8.6vw,7rem)] font-semibold leading-[1.05] tracking-tight"
        >
          Building <span className="text-flame">Digital</span>
          <br /> and <span className="text-flame">People</span>
          <br /> Infrastructure.
        </h2>
        <dl className="reveal mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-24">
          {infrastructure.map((i) => (
            <div key={i.name}>
              <dt className="text-2xl font-semibold">
                <Photo photo={i.photo} className="mb-7 aspect-[3/2]" />
                {i.name}
              </dt>
              <dd className="mt-3 max-w-md text-lg leading-relaxed text-white/75">{i.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Build() {
  return (
    <section id="build" aria-labelledby="build-heading" className="scroll-mt-32 bg-white py-16 lg:py-28">
      <div className={wrap}>
        <ChapterHeading id="build" title="Websites and apps your customers will enjoy using.">
          Tell us how your business works and we&apos;ll design, build and launch the software to run
          it, then stay on to look after it.
        </ChapterHeading>

        <ul className="reveal mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {buildServices.map((s) => (
            <li key={s.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/70">{s.text}</p>
            </li>
          ))}
        </ul>
        <TextLink href="/services/app-development" className="mt-10 text-primary">
          See how we build
        </TextLink>

        {/* The proof: products already live */}
        <div id="products" className="reveal mt-14 scroll-mt-40 lg:mt-20">
          <h3 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Already live and in use
          </h3>
          <div className="mt-8 overflow-hidden rounded-3xl bg-mist">
            <article className="grid items-center gap-8 bg-ink p-7 text-white md:grid-cols-[1fr_auto] md:p-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
                <Image src={edgrid.logo} alt="" width={64} height={64} className="h-16 w-16 rounded-2xl" />
                <div>
                  <h4 className="text-xl font-semibold">Edgrid, our own product</h4>
                  <p className="mt-2 max-w-2xl leading-relaxed text-white/80">
                    {edgrid.headline} {edgrid.summary}
                  </p>
                </div>
              </div>
              <a
                href={edgrid.startUrl}
                target="_blank"
                rel="noopener"
                className={`${button} bg-primary text-white hover:bg-white hover:text-ink`}
              >
                Get your free school website
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </article>

            <ul className="grid md:grid-cols-2">
              {clientProducts.map((p) => (
                <li
                  key={p.name}
                  className="border-t border-ink/10 md:even:border-l"
                >
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    className="group flex h-full flex-col p-7 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:p-8"
                  >
                    <span className="flex items-center gap-4">
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white">
                        {p.logo ? (
                          <Image src={p.logo} alt="" fill sizes="48px" className="object-contain" />
                        ) : (
                          <span aria-hidden="true" className="grid h-full place-items-center text-xl font-semibold text-ink">{p.name[0]}</span>
                        )}
                      </span>
                      <span>
                        <span className="block text-lg font-semibold text-ink">{p.name}</span>
                        <span className="block text-sm text-ink/65">{p.kind}, for a client</span>
                      </span>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="ml-auto text-xl text-ink/40 transition-colors group-hover:text-primary"
                      />
                    </span>
                    <span className="mt-5 flex-1 leading-relaxed text-ink/70">{p.summary}</span>
                    <span className="mt-5 text-sm font-semibold text-ink">{p.meta}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Handoff to="protect">Once your software is live, it has to stay safe. Next:</Handoff>
      </div>
    </section>
  );
}

function Protect() {
  return (
    <section
      id="protect"
      aria-labelledby="protect-heading"
      className="scroll-mt-32 bg-ink py-16 text-white lg:py-28"
    >
      <div className={wrap}>
        <ChapterHeading id="protect" title="Security that keeps your business open." dark>
          One attack can cost you your money, your data and your customers&apos; trust. Our
          cybersecurity team, CyBouncer, finds the weak spots first and stays on guard.
        </ChapterHeading>

        <ol className="reveal relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[13px] top-3 w-0.5 bg-white/15 md:bottom-auto md:left-0 md:right-0 md:top-[13px] md:h-0.5 md:w-auto"
          />
          {protectSteps.map((s) => (
            <li key={s.title} className="relative pl-14 md:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-7 w-7 rounded-full border-[7px] border-ink bg-flame md:static md:block"
              />
              <h3 className="text-xl font-semibold md:mt-6">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-16 grid gap-5 md:grid-cols-2">
          <Photo photo={photos.staffTraining} className="aspect-[16/10]" />
          <Photo photo={photos.staffGroup} className="aspect-[16/10]" />
        </div>
        <p className="reveal mt-6 max-w-prose text-lg leading-relaxed text-white/75">
          We train staff too, because most attacks start with one person clicking the wrong link.
        </p>

        <div className="reveal mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <Link href="/services/cyber-security/contact" className={`${button} bg-white text-ink hover:bg-flame`}>
            Ask for a security check
          </Link>
          <TextLink href="/services/cybouncer">See CyBouncer plans</TextLink>
        </div>

        <Handoff to="train" dark>
          Good systems need skilled people, so we teach them. Next:
        </Handoff>
      </div>
    </section>
  );
}

function Train() {
  return (
    <section id="train" aria-labelledby="train-heading" className="scroll-mt-32 bg-white py-16 lg:py-28">
      <div className={wrap}>
        <ChapterHeading id="train" title="Learn tech from people who work in it.">
          Digitanotion Academy teaches in hands-on classes in Awka. You practise on real
          projects and finish with a certificate that employers can verify online.
        </ChapterHeading>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-8 md:aspect-auto md:min-h-[26rem]">
            <Image
              src={photos.class.src}
              alt={photos.class.alt}
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-4 md:aspect-auto">
            <Image
              src={photos.trainer.src}
              alt={photos.trainer.alt}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="reveal mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {coursePaths.map((path) => (
            <div key={path.title}>
              <h3 className="text-xl font-semibold text-ink">{path.title}</h3>
              <p className="text-ink/65">{path.note}</p>
              <ul className="mt-5 border-t-2 border-ink">
                {path.courses.map((c) => (
                  <li key={c.href} className="border-b border-ink/10">
                    <Link
                      href={c.href}
                      className={`group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-primary ${focus}`}
                    >
                      <span className="font-medium">{c.name}</span>
                      <span className="shrink-0 text-sm text-ink/65">{c.time}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 lg:mt-28">
          <Capstone inside />
        </div>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <Link href="/academy" className={primary}>
            See courses and fees
          </Link>
          <TextLink href={`${PORTAL_URL}/login`} className="text-ink">
            Student login
          </TextLink>
        </div>

        <Handoff to="community">Talent is everywhere, but the chance to learn isn&apos;t. Next:</Handoff>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="scroll-mt-32 bg-mist py-16 lg:py-28"
    >
      <div className={wrap}>
        <ChapterHeading id="community" title="We take what we know back to young Africans.">
          Our money is with the people. Alongside our paid work, we run programmes that teach cyber
          safety, open up tech careers and bring innovation into schools.
        </ChapterHeading>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-[30rem]">
            <Image
              src={photos.assembly.src}
              alt={photos.assembly.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="reveal border-t-2 border-ink">
            {programmes.map((p) => (
              <li key={p.name} className="border-b border-ink/10">
                <Link href={p.href} className={`group flex items-start gap-6 py-6 ${focus}`}>
                  <span className="flex-1">
                    <span className="block text-xl font-semibold text-ink transition-colors group-hover:text-primary">
                      {p.name}
                    </span>
                    <span className="mt-1 block leading-relaxed text-ink/70">{p.text}</span>
                  </span>
                  <FiArrowRight
                    aria-hidden="true"
                    className="mt-1.5 shrink-0 text-xl text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal mt-5 grid gap-5 sm:grid-cols-3 lg:mt-8">
          {[photos.listeningOutside, photos.schoolTalk, photos.talents].map((p) => (
            <Photo key={p.src} photo={p} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/3]" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section aria-labelledby="trust-heading" className="bg-white py-16 lg:py-28">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <div className="reveal relative mx-auto w-full max-w-sm lg:col-span-5">
          <Image
            src="/images/awards/6th-eastern-merit-awards-presentation.jpg"
            alt="Digitanotion receiving the Special Recognition Award at the 6th Eastern Nigeria Merit Awards in Awka"
            width={960}
            height={1280}
            sizes="(min-width: 1024px) 384px, 90vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover"
          />
          <Image
            src="/images/awards/6th-eastern-merit-awards-certificate.jpg"
            alt="The Special Recognition Award certificate presented to Digitanotion"
            width={450}
            height={800}
            sizes="130px"
            className="absolute -bottom-6 -right-3 w-28 rounded-lg border-4 border-white shadow-xl sm:-right-8 sm:w-32"
          />
        </div>
        <div className="reveal lg:col-span-7 lg:pl-6">
          <h2
            id="trust-heading"
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-ink md:text-5xl"
          >
            Since 2019, four rules have guided the work.
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.name}>
                <dt className="text-lg font-semibold text-ink">{p.name}</dt>
                <dd className="mt-1 text-ink/70">{p.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 border-t border-ink/10 pt-8 text-lg leading-relaxed text-ink/75">
            In May 2026 that work earned Digitanotion a{" "}
            <strong className="font-semibold text-ink">Special Recognition Award</strong> at the 6th
            Eastern Nigeria Merit Awards, presented by the Nigeria Festival of Awards Magazine.
          </p>
          <TextLink href="/about" className="mt-8 text-primary">
            More about us
          </TextLink>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section aria-labelledby="faq-heading" className="bg-white pb-16 lg:pb-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <h2
          id="faq-heading"
          className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-5xl lg:col-span-5"
        >
          Common questions
        </h2>
        <div className="border-t-2 border-ink lg:col-span-7">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-ink/10">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink hover:text-primary [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <h3>{f.q}</h3>
                <FiPlus
                  aria-hidden="true"
                  className="shrink-0 text-xl transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const nextSteps = [
  { label: "Build something", note: "A website, app or system", href: "/start-a-project" },
  { label: "Secure my business", note: "Get a security check", href: "/services/cyber-security/contact" },
  { label: "Learn a tech skill", note: "Join the next class", href: "/academy" },
];

function NextStep() {
  return (
    <section aria-labelledby="next-heading" className="bg-primary py-16 text-white lg:py-28">
      <div className={wrap}>
        <h2
          id="next-heading"
          className="reveal text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
        >
          What would you like to do?
        </h2>
        <ul className="reveal mt-12 grid divide-y divide-white/30 border-y border-white/30 md:grid-cols-3 md:divide-x md:divide-y-0">
          {nextSteps.map((s) => (
            <li key={s.label}>
              <Link
                href={s.href}
                className="group flex h-full items-end justify-between gap-6 py-7 transition-colors md:px-8 hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current md:min-h-48 md:py-8"
              >
                <span>
                  <span className="block text-2xl font-semibold">{s.label}</span>
                  <span className="mt-1 block">{s.note}</span>
                </span>
                <FiArrowRight
                  aria-hidden="true"
                  className="shrink-0 text-2xl transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">
          Not sure yet?{" "}
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener"
            className={`font-semibold underline underline-offset-4 ${focus}`}
          >
            Chat with us on WhatsApp
          </a>{" "}
          or call{" "}
          <a href={contact.phoneHref} className={`font-semibold underline underline-offset-4 ${focus}`}>
            {contact.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mantra />
      <ChapterNav />
      <Build />
      <Protect />
      <Train />
      <Community />
      <Trust />
      <Questions />
      <NextStep />
    </>
  );
}
