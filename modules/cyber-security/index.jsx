import Link from "next/link";
import { protectSteps } from "@/modules/home/home-data";
import { Closing, Faq, PageHero, RuledGrid, Section, ServiceSchema, Steps, TextLink, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const services = [
  { title: "Security testing", text: "We attack your network, website, app or API the way a criminal would, with your written permission, then show you how to close each gap." },
  { title: "Monitoring", text: "We watch your systems for threats and act on alerts, so a problem is caught early." },
  { title: "Incident response", text: "We contain an attack, find out how it happened, recover what we can and help you get back to work." },
  { title: "Staff awareness training", text: "Practical sessions and practice phishing emails that teach your team to spot a trick." },
  { title: "Secure development", text: "Security checks built into how your developers write, test and release software." },
  { title: "Advice and policy", text: "Risk assessments, security policies and preparation for the rules your business must follow." },
];

const faqs = [
  { q: "Is it safe to let you test our systems?", a: "Yes. We agree in writing what we may test, when, and what is off limits. Nothing is tested without that permission, and what we find stays confidential." },
  { q: "We are a small business. Do we need this?", a: "Small businesses are attacked too, often because their systems are easier to break into. Our CyBouncer plans are priced for smaller budgets." },
  { q: "What should we do if we are being attacked now?", a: "Call us. Disconnect affected devices from the internet if you can, but don't switch them off or delete anything, because the evidence helps us understand what happened." },
  { q: "What do we receive after a security test?", a: "A report in plain language: what we found, how serious each problem is and how to fix it. We go through it with you." },
];

export default function CyberSecurityPage() {
  return (
    <>
      <ServiceSchema name="Cybersecurity services" description="Security testing, monitoring, incident response, staff training and advice for businesses." path="/services/cyber-security" />
      <PageHero
        title="Find the weak spots before someone else does."
        photo={photos.instructor}
        crumb={{ href: "/services", label: "All services" }}
        actions={
          <>
            <Link href="/services/cyber-security/contact" className={primary}>
              Ask for a security check
            </Link>
            <TextLink href="/services/cybouncer">See CyBouncer plans</TextLink>
          </>
        }
      >
        <p>One attack can cost you your money, your data and your customers&apos; trust. Our cybersecurity team, CyBouncer, helps you prevent it.</p>
      </PageHero>
      <Section tone="mist" title="How we can help">
        <RuledGrid items={services} cols={3} />
      </Section>
      <Section tone="ink" title="What working with us looks like">
        <Steps items={protectSteps} dark />
      </Section>
      <Faq items={faqs} />
      <Closing
        title="How safe is your business today?"
        action={{ label: "Ask for a security check", href: "/services/cyber-security/contact" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Tell us what you run and what worries you. We&apos;ll suggest where to begin.
      </Closing>
    </>
  );
}
