import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { REGISTER_URL } from "@/modules/home/site";
import {
  Closing,
  Faq,
  PageHero,
  Section,
  Steps,
  TextLink,
  focus,
  primary,
} from "@/modules/site/ui";
import { courseGroups } from "./courses";

const journey = [
  { title: "Learn", text: "Live classes with weekly assessments, so you always know how you are doing." },
  { title: "Do", text: "Labs and projects in every course, ending with a capstone you plan yourself." },
  { title: "Score", text: "Reach at least 70% in your capstone project." },
  { title: "Certify", text: "Receive a certificate with a number employers can check online." },
  { title: "Experience", text: "Qualify for an internship at Digitanotion or with a partner." },
  { title: "Grow", text: "Join our alumni network and keep learning with people you know." },
];

const photos = [
  { src: "gallery-2", alt: "Students working together around laptops during a class", span: "col-span-2 row-span-2" },
  { src: "gallery-5", alt: "An instructor teaching a live cybersecurity class" },
  { src: "gallery-3", alt: "A team member presenting on a wall-mounted screen" },
  { src: "gallery-7", alt: "Students gathered around a laptop, learning from each other" },
  { src: "gallery-8", alt: "Students talking through a question at their laptops" },
];

const soon = [
  "Digital Forensics",
  "Networking Essentials",
  "Cloud Computing",
  "Digital Marketing",
  "Design Thinking",
  "Business Technology",
];

const faqs = [
  {
    q: "Do I need any experience to join?",
    a: "Not for the beginner courses. Computing Essentials, Web Development Fundamentals and Cybersecurity Foundations all start from zero. Each course page says what you need to know first.",
  },
  {
    q: "How much do the courses cost?",
    a: "Each course page shows its fee. Many courses can be paid for one step at a time, so you can start with what you can afford. Paying for the full course at once costs less.",
  },
  {
    q: "Can I learn online?",
    a: "Yes, for many of the courses. Computing Essentials, Mobile App Development, Backend Engineering and Ethical Hacking are taught in the classroom in Awka.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes. You receive a certificate when you complete a course and score at least 70% in your capstone. Employers can check it on our website using its number.",
  },
  {
    q: "Where is the Academy?",
    a: "At Suite 6, Mgbajiaka Area, along the Onitsha-Enugu Expressway, opposite East-End Hotel, Awka, Anambra State.",
  },
  {
    q: "Can I get a refund?",
    a: "You can be refunded if your class has not started. The refund policy on this website explains how.",
  },
];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        title="Learn a tech skill you can work with."
        image="/images/academy/life/gallery-4.webp"
        alt="A Digitanotion Academy class lined up together after a training session"
        actions={
          <>
            <a href={REGISTER_URL} className={primary}>
              Register
            </a>
            <TextLink href="#courses">See all courses</TextLink>
          </>
        }
      >
        <p>
          Digitanotion Academy teaches software, cybersecurity, data and design in small steps, with
          real projects. Come to the classroom in Awka or join online.
        </p>
      </PageHero>

      <Section
        id="courses"
        tone="mist"
        title="Find your course"
        intro="Many courses can be paid for one step at a time. Open a course to see its fee, lessons and what you need to know first."
      >
        <div className="space-y-16">
          {courseGroups.map((g) => (
            <div key={g.title} className="reveal grid gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">{g.title}</h3>
                <p className="mt-1 text-ink/70">{g.note}</p>
              </div>
              <ul className="border-t-2 border-ink lg:col-span-9">
                {g.courses.map((c) => (
                  <li key={c.href} className="border-b border-ink/10">
                    <Link
                      href={c.href}
                      className={`group grid gap-x-8 gap-y-2 py-6 md:grid-cols-[1fr_11rem_1.5rem] ${focus}`}
                    >
                      <span>
                        <span className="block text-xl font-semibold text-ink transition-colors group-hover:text-primary">
                          {c.name}
                        </span>
                        <span className="mt-1 block max-w-prose leading-relaxed text-ink/70">{c.text}</span>
                      </span>
                      <span className="flex flex-wrap gap-x-4 text-ink/70 md:block">
                        <span className="block font-medium text-ink">{c.duration}</span>
                        <span className="block">{c.level}</span>
                        <span className="block">{c.format}</span>
                      </span>
                      <FiArrowRight
                        aria-hidden="true"
                        className="mt-1.5 hidden text-xl text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-primary md:block"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-prose leading-relaxed text-ink/75">
          <strong className="font-semibold text-ink">Not open yet:</strong> {soon.join(", ")}.{" "}
          <Link href="/contact" className={`font-semibold text-ink underline underline-offset-4 ${focus}`}>
            Tell us
          </Link>{" "}
          if you want one of these.
        </p>
      </Section>

      <Section
        title="From first class to first experience"
        intro="Every student follows the same path, whichever course they choose."
      >
        <Steps items={journey} />
      </Section>

      <section aria-label="Life at the Academy" className="bg-white pb-16 lg:pb-24">
        <ul className="reveal mx-auto grid max-w-7xl auto-rows-[11rem] grid-cols-2 gap-4 px-5 md:auto-rows-[16rem] md:grid-cols-4 lg:px-10">
          {photos.map((p) => (
            <li key={p.src} className={`relative overflow-hidden rounded-3xl bg-mist ${p.span || ""}`}>
              <Image
                src={`/images/academy/life/${p.src}.webp`}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faqs} />

      <Closing
        title="Not sure which course is right for you?"
        action={{ label: "Ask us", href: "/contact" }}
        second={{ label: "Register on the student portal", href: REGISTER_URL }}
      >
        Tell us where you are starting from and we&apos;ll suggest one.
      </Closing>
    </>
  );
}
