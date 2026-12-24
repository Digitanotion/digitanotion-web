import { contact } from "@/modules/home/site";
import { Closing, Faq, PageHero, RuledGrid, Section, Steps, TextLink, primary } from "@/modules/site/ui";

const ask = `mailto:${contact.email}?subject=${encodeURIComponent("Tech6Project: next cohort")}`;

const tracks = [
  { title: "Front-end development", text: "React, Next.js and fast, accessible pages." },
  { title: "Back-end development", text: "Laravel, APIs and database design." },
  { title: "Product design", text: "Research, prototypes and design systems." },
  { title: "Digital marketing", text: "Strategy, content and analytics." },
  { title: "Cybersecurity", text: "Security testing, architecture and compliance." },
  { title: "Mobile development", text: "Flutter, Dart and app architecture." },
];

const phases = [
  { title: "Settle in", text: "Onboarding, professional skills and choosing the project you'll work on." },
  { title: "Build", text: "Full project work across tracks, with security and performance built in." },
  { title: "Launch", text: "Release the project, finish your portfolio and prepare for work." },
];

const selection = [
  { title: "Apply", text: "Fill in the application form when a cohort opens." },
  { title: "Assessment", text: "Show us what you can do in your track." },
  { title: "Interview", text: "We talk about how you learn and work with others." },
  { title: "Join", text: "Selected people are onboarded and matched with mentors." },
];

const faqs = [
  { q: "Is it paid?", a: "No. Tech6Project is an unpaid internship. You get mentoring, real project experience, a certificate and references. Power and internet are free on office days." },
  { q: "Do I have to come to the office?", a: "Yes, two days a week in Awka. You work remotely for the other three." },
  { q: "Who can apply?", a: "Recent graduates and people changing career who already have basic skills in one of the tracks." },
  { q: "When is the next cohort?", a: "Applications for Cohort 4 closed on 21 February 2026. Email us and we'll tell you when the next one opens." },
];

export default function Tech6ProjectPage() {
  return (
    <>
      <PageHero
        title="From learning to earning, in six months."
        image="/images/home/tech6.webp"
        alt="Tech6Project participants in Digitanotion shirts during a group session"
        actions={
          <>
            <a href={ask} className={primary}>
              Ask about the next cohort
            </a>
            <TextLink href="#selection">How to get in</TextLink>
          </>
        }
      >
        <p>
          Tech6Project is an internship for people who have finished training but have no experience
          to show. You join a small team, build a real product with mentors and leave with a
          portfolio.
        </p>
      </PageHero>
      <Section tone="mist" title="Choose one of six tracks" intro="People from every track work together on the same project, the way a real product team does.">
        <RuledGrid items={tracks} cols={3} />
      </Section>
      <Section tone="ink" title="How the six months run">
        <Steps items={phases} dark />
      </Section>
      <Section id="selection" title="How to get in" intro="Places are few and many people apply, so we choose carefully.">
        <Steps items={selection} />
      </Section>
      <Faq items={faqs} />
      <Closing
        title="Need to build your skills first?"
        action={{ label: "See Academy courses", href: "/academy" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Take a course, finish your capstone, then apply with something to show.
      </Closing>
    </>
  );
}
