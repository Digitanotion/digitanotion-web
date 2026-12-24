import Link from "next/link";
import Projects from "@/modules/site/Projects";
import { Closing, Faq, PageHero, RuledGrid, Section, ServiceSchema, TextLink, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const systems = [
  { title: "Stock and sales", text: "Know what you have, what sold and what to reorder, across every branch." },
  { title: "Bookings and appointments", text: "Let customers book themselves, and stop double bookings." },
  { title: "Payments and invoices", text: "Send bills, take payments and see who still owes you." },
  { title: "Records and reports", text: "Keep staff, student, patient or customer records safe and easy to search." },
  { title: "Joining your tools", text: "Connect the systems you already have, so nobody types the same thing twice." },
  { title: "Moving off old software", text: "Bring your data across from spreadsheets or a system that no longer fits." },
];

const faqs = [
  { q: "Why build software instead of buying it?", a: "Ready-made software is often the right choice, and we'll say so if it is. Building makes sense when nothing on the market fits how you work, or when fees keep growing with every user." },
  { q: "Can it work on desktop, web and mobile?", a: "Yes. Most business systems can run in the browser, so they work on any computer or phone. We can add mobile or desktop apps where you need them." },
  { q: "How do you keep our data safe?", a: "Security is part of the build. People see only what their role allows, connections are encrypted, and we test before launch. Our cybersecurity team can keep monitoring it afterwards." },
  { q: "How do we pay?", a: "We quote the full project, then split it into phases. You pay to start each phase after you've approved the one before it." },
];

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <ServiceSchema name="Custom business software" description="Software for stock, bookings, payments and records, built around how an organisation works." path="/services/software-development" />
      <PageHero
        title="Software that fits the way you already work."
        photo={photos.talking}
        crumb={{ href: "/services", label: "All services" }}
        actions={
          <>
            <Link href="/start-a-project?need=software" className={primary}>
              Start a project
            </Link>
            <TextLink href="/services/app-development">Need a website or app?</TextLink>
          </>
        }
      >
        <p>If your business runs on paper, spreadsheets and WhatsApp messages, we can turn that into one system your team will actually use.</p>
      </PageHero>
      <Section tone="mist" title="Problems we can take off your hands">
        <RuledGrid items={systems} cols={3} />
      </Section>
      <Section title="Software we've already launched">
        <Projects />
      </Section>
      <Faq items={faqs} />
      <Closing
        title="Which job takes up too much of your day?"
        action={{ label: "Start a project", href: "/start-a-project?need=software" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Tell us about it, and we&apos;ll tell you what software could do.
      </Closing>
    </>
  );
}
