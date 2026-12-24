import Link from "next/link";
import { Closing, Faq, PageHero, RuledGrid, Section, ServiceSchema, Steps, TextLink, primary } from "@/modules/site/ui";

const subjects = [
  { title: "Web development", text: "Students build real pages and games, moving from blocks to HTML, CSS and JavaScript as they grow." },
  { title: "Artificial intelligence", text: "They learn what AI can and can't do, train simple models and use AI tools responsibly." },
  { title: "Cybersecurity", text: "They practise strong passwords, spotting phishing and protecting themselves and others online." },
];

const levels = [
  { title: "Junior primary", text: "Simple animation, talking to AI and staying safe online." },
  { title: "Senior primary", text: "First web pages and games, making things with AI, and basic protection." },
  { title: "Secondary", text: "Full projects, AI inside apps and the basics of ethical hacking." },
];

const how = [
  { title: "Choose a plan", text: "Pick what students will learn and the days that suit your timetable." },
  { title: "We come to you", text: "Our trainers teach hands-on lessons in your school. Materials are included." },
  { title: "Students build", text: "They work in groups on projects that solve problems they recognise." },
  { title: "Everyone sees it", text: "The term ends with a Cyber + AI Expo for teachers, parents and the community." },
];

const faqs = [
  { q: "How much does DILS cost?", a: "Plans start from ₦7,000 per student, per term, for one subject. The price depends on how many subjects you choose and how many students join. Schools with 55 students or more qualify for special pricing." },
  { q: "Will it disturb our normal classes?", a: "No. We agree the days and times with you and teach around your timetable." },
  { q: "Do students get a certificate?", a: "Students earn a digital badge or certificate, depending on the plan your school chooses." },
  { q: "Who teaches the lessons?", a: "Digitanotion trainers, who come to your school." },
];

export default function DILSPage() {
  return (
    <>
      <ServiceSchema name="Digitanotion Innovation Labs for Schools (DILS)" description="Web development, artificial intelligence and cybersecurity lessons taught inside schools." path="/dils" />
      <PageHero
        title="An innovation lab inside your school."
        image="/images/academy/life/gallery-7.webp"
        alt="Students gathered around a laptop, learning together"
        actions={
          <>
            <Link href="/dils/get-in-touch" className={primary}>
              Bring DILS to your school
            </Link>
            <TextLink href="https://edgrid.net">Get a free school website</TextLink>
          </>
        }
      >
        <p>
          Digitanotion Innovation Labs for Schools (DILS) teaches your students to build with web
          technology and AI, and to stay safe online. Our trainers come to you.
        </p>
      </PageHero>
      <Section tone="mist" title="Three subjects, one lab">
        <RuledGrid items={subjects} cols={3} />
      </Section>
      <Section title="Lessons that fit their age">
        <RuledGrid items={levels} cols={3} />
      </Section>
      <Section tone="ink" title="How it works" intro="From ₦7,000 per student, per term.">
        <Steps items={how} dark />
      </Section>
      <Faq items={faqs} />
      <Closing
        title="What could your students build?"
        action={{ label: "Bring DILS to your school", href: "/dils/get-in-touch" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Tell us about your school and we&apos;ll suggest a plan.
      </Closing>
    </>
  );
}
