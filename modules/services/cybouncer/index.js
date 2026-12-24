import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import { Closing, Faq, PageHero, RuledGrid, Section, ServiceSchema, TextLink, onDark, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const chat = (plan) =>
  `https://wa.me/2348073735836?text=${encodeURIComponent(`Hi! I'm interested in the CyBouncer ${plan} plan.`)}`;

const plans = [
  {
    name: "Essential Guardian",
    for: "For small businesses that need the basics covered",
    price: "₦15,000",
    offer: "₦6,000",
    features: ["Basic security monitoring", "Malware scanning", "Uptime monitoring", "Weekly backups", "Monthly updates", "Email support, reply within 48 hours"],
  },
  {
    name: "Growth Partner",
    for: "For growing businesses that depend on their website",
    price: "₦35,000",
    offer: "₦14,000",
    recommended: true,
    features: ["Everything in Essential Guardian", "Daily backups", "Weekly performance work", "Monthly visibility report", "Competitor analysis each month", "4 hours of content updates a month", "Basic search optimisation", "Priority support, reply within 24 hours"],
  },
  {
    name: "Enterprise Shield",
    for: "For established businesses that can't afford downtime",
    price: "₦75,000",
    offer: "₦30,000",
    features: ["Everything in Growth Partner", "Real-time security monitoring", "Hourly backups", "Strategy session every two weeks", "Your own account manager", "Compliance support", "Staff security training", "Emergency response within 4 hours"],
  },
];

const covers = [
  { title: "Security", text: "We watch for threats, scan for malware, patch weak spots and respond when something goes wrong." },
  { title: "Upkeep", text: "Backups, updates and uptime checks, so your site keeps working and can be restored." },
  { title: "Growth", text: "Search visibility, analytics and regular advice on what to improve next." },
];

const faqs = [
  { q: "What happens after my developer finishes my website or app?", a: "CyBouncer takes over. We manage security, updates, backups and performance." },
  { q: "How does the launch offer work?", a: "New subscribers get 60% off any plan for the first three months. After that the plan renews at the standard price. The offer is limited to the first 50 clients." },
  { q: "What if hackers attack?", a: "Our response team contains the threat, limits the damage and restores your service. On Enterprise Shield we respond within 4 hours." },
  { q: "What is the Protected by CyBouncer badge?", a: "A badge for your website that shows customers you take security seriously." },
];

export default function CyBouncerPage() {
  return (
    <>
      <ServiceSchema name="CyBouncer managed security" description="Monthly plans covering security monitoring, backups, updates and incident response for websites and apps." path="/services/cybouncer" />
      <PageHero
        title="CyBouncer looks after your website once it's live."
        photo={photos.laptops}
        crumb={{ href: "/services", label: "All services" }}
        actions={
          <>
            <a href="#plans" className={primary}>
              See plans and prices
            </a>
            <TextLink href="/services/cyber-security">All security services</TextLink>
          </>
        }
      >
        <p>Building a website or app is only the beginning. For a monthly fee, we keep it secure, updated and backed up, so you can get on with your business.</p>
      </PageHero>
      <Section tone="mist" title="What we take care of">
        <RuledGrid items={covers} cols={3} />
      </Section>
      <Section
        id="plans"
        tone="ink"
        title="Choose the cover you need"
        intro="New clients pay 60% less for the first three months. The offer is for the first 50 clients."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p) => {
            const soft = p.recommended ? "text-ink/70" : "text-white/70";
            return (
              <article key={p.name} className={`flex flex-col rounded-3xl p-7 lg:p-9 ${p.recommended ? "bg-white text-ink" : "border border-white/20"}`}>
                <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
                <p className={`mt-2 ${soft}`}>
                  {p.recommended && <strong className="font-semibold text-primary">Recommended. </strong>}
                  {p.for}
                </p>
                <p className="mt-7">
                  <span className="text-4xl font-semibold tracking-tight">{p.offer}</span> a month
                </p>
                <p className={soft}>then {p.price} after three months</p>
                <ul className={`mb-9 mt-7 flex-1 space-y-3 border-t pt-7 ${p.recommended ? "border-ink/15" : "border-white/20"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <FiCheck aria-hidden="true" className={`mt-1 shrink-0 ${p.recommended ? "text-primary" : "text-flame"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={chat(p.name)} target="_blank" rel="noopener" className={p.recommended ? primary : onDark}>
                  Get this plan
                </a>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-white/75">
          Plans are covered by our{" "}
          <Link href="/terms/clients" className="font-semibold text-white underline underline-offset-4">
            client terms
          </Link>
          .
        </p>
      </Section>
      <Faq items={faqs} />
      <Closing
        title="Not sure which plan fits?"
        action={{ label: "Ask for a security check", href: "/services/cyber-security/contact" }}
        second={{ label: "Contact us", href: "/contact" }}
      >
        Tell us what you run and we&apos;ll recommend one.
      </Closing>
    </>
  );
}
