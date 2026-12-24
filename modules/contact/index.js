import EnquiryForm from "@/modules/forms/EnquiryForm";
import { REGISTER_URL, contact, socials } from "@/modules/home/site";
import { LinkList, TextLink, focus, wrap } from "@/modules/site/ui";

const map =
  "https://www.google.com/maps/search/?api=1&query=Digitanotion%20Limited%2C%20Onitsha-Enugu%20Expressway%2C%20Awka";
const big = `font-semibold text-ink underline decoration-ink/25 underline-offset-8 transition-colors hover:text-primary ${focus}`;

const shortcuts = [
  {
    title: "Start a project",
    text: "Tell us about the website, app or software you need.",
    href: "/start-a-project",
  },
  {
    title: "Ask for a security check",
    text: "Get help finding and closing security gaps in your business.",
    href: "/services/cyber-security/contact",
  },
  {
    title: "Register for a course",
    text: "Create your student account on the Academy portal.",
    href: REGISTER_URL,
  },
  {
    title: "Bring Innovation Labs to your school",
    text: "Coding, AI and cybersecurity lessons inside your school.",
    href: "/dils/get-in-touch",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-white py-14 lg:py-20">
        <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h1 className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl">
              Talk to us.
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink/75">
              WhatsApp is the quickest way to reach us. You can also call, email or visit the
              office.
            </p>
            <dl className="mt-10 max-w-md border-t-2 border-ink">
              {[
                ["WhatsApp", <a key="w" href={contact.whatsapp} target="_blank" rel="noopener" className={big}>{contact.phone}</a>],
                ["Phone", <a key="p" href={contact.phoneHref} className={big}>{contact.phone}</a>],
                ["Email", <a key="e" href={`mailto:${contact.email}`} className={`${big} break-all`}>{contact.email}</a>],
                ["Open", contact.hours],
                [
                  "Visit",
                  <address key="v" className="not-italic">
                    {contact.street}, {contact.landmark.toLowerCase().replace("east-end hotel", "East-End Hotel")},{" "}
                    {contact.city}, {contact.state}
                    <br />
                    <TextLink href={map} className="mt-3 text-primary">
                      Get directions
                    </TextLink>
                  </address>,
                ],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-ink/10 py-5">
                  <dt className="text-ink/65">{label}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener" className={`font-medium text-ink/75 transition-colors hover:text-primary ${focus}`}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl bg-mist p-6 sm:p-10 lg:col-span-7">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              Send a message
            </h2>
            <EnquiryForm kind="contact" />
          </div>
        </div>
      </section>
      <section className="bg-white pb-16 lg:pb-24">
        <div className={wrap}>
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Know what you need already?
          </h2>
          <LinkList items={shortcuts} />
        </div>
      </section>
    </>
  );
}
