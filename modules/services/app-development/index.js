import Link from "next/link";
import Projects from "@/modules/site/Projects";
import { Closing, Faq, PageHero, RuledGrid, Section, ServiceSchema, Steps, TextLink, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const kinds = [
  { title: "Websites", text: "Company sites and online stores that load fast, work on every phone and can be found on Google." },
  { title: "Web apps and portals", text: "Systems people sign in to: school portals, booking systems, dashboards and marketplaces." },
  { title: "Mobile apps", text: "Android and iPhone apps, from the first sketch to the app store." },
  { title: "Connections", text: "Payments, maps, messaging and the other tools your business already uses, joined up." },
];

const process = [
  { title: "Understand", text: "We learn how your business works, agree what the software must do, and write it down." },
  { title: "Design", text: "You see and try the screens before we build them, while changes are still quick." },
  { title: "Build", text: "We build in phases and show you working software as we go." },
  { title: "Test", text: "We check that it is secure, reliable and easy to use on real devices." },
  { title: "Launch", text: "We put it live, set up monitoring and show your team how to use it." },
  { title: "Look after it", text: "Updates, fixes and improvements, for as long as you want us." },
];

const faqs = [
  { q: "How much does a website or app cost?", a: "It depends on what it has to do. Tell us what you need through the Start a project form and we'll send a quote for the full project, split into phases. You pay to start each phase, not the whole project at once." },
  { q: "How long does it take?", a: "We give you a timeline with your quote, once we know what you need. The size of the project and how quickly we get your content and feedback make the biggest difference." },
  { q: "Can you improve a website or app I already have?", a: "Yes. Send us the link and tell us what isn't working. We'll look at it and tell you whether to repair it or rebuild it." },
  { q: "What do you need from me to begin?", a: "A clear idea of the problem you want solved. If you have a logo, text, photos or examples you like, they help, but you can start without them." },
  { q: "Do you build for businesses like mine?", a: "Sometimes. We build what each client asks for and never share one client's private plans, code or unreleased features with another. If you need us to work only with you in your market, ask for an exclusivity agreement before we begin." },
  { q: "What happens after launch?", a: "You can keep us on to maintain it, and our CyBouncer plans cover security, backups and monitoring." },
];

export default function AppDevelopmentPage() {
  return (
    <>
      <ServiceSchema name="Website and app development" description="Custom websites, web apps and mobile apps, designed, built and supported by Digitanotion." path="/services/app-development" />
      <PageHero
        title="Websites and apps your customers will enjoy using."
        photo={photos.atWork}
        crumb={{ href: "/services", label: "All services" }}
        actions={
          <>
            <Link href="/start-a-project" className={primary}>
              Start a project
            </Link>
            <TextLink href="#work">See what we&apos;ve built</TextLink>
          </>
        }
      >
        <p>We design, build and launch software around the way your business works, then stay on to look after it.</p>
      </PageHero>
      <Section tone="mist" title="What we can build for you">
        <RuledGrid items={kinds} />
      </Section>
      <Section id="work" title="Open them and see" intro="These products are live. One is ours, and the others were built for clients.">
        <Projects />
      </Section>
      <Section tone="ink" title="How a project runs" intro="You always know what is being built, what it costs and what comes next.">
        <Steps items={process} dark />
      </Section>
      <Faq items={faqs} />
      <Closing
        title="What would you like to build?"
        action={{ label: "Start a project", href: "/start-a-project" }}
        second={{ label: "Read our client terms", href: "/terms/clients" }}
      >
        Answer a few questions and we&apos;ll come back with a plan and a quote.
      </Closing>
    </>
  );
}
