import { FiCheck } from "react-icons/fi";
import { contact } from "@/modules/home/site";
import { Closing, PageHero, Photo, Section, TextLink, primary } from "@/modules/site/ui";

const book = (name) =>
  `https://wa.me/2348073735836?text=${encodeURIComponent(`Hello Digitanotion, I'd like to book the ${name}.`)}`;
const map =
  "https://www.google.com/maps/search/?api=1&query=Digitanotion%20Limited%2C%20Onitsha-Enugu%20Expressway%2C%20Awka";

const spaces = [
  { name: "Shared desk", price: "₦3,500", unit: "a day", text: "A seat in our open workspace, for freelancers and remote workers.", features: ["Unlimited fast WiFi", "Power supply", "Access to community events"] },
  { name: "Special desk", price: "₦6,000", unit: "a day", text: "A table and chair kept just for you.", features: ["Unlimited fast WiFi", "Power supply", "Water and snacks", "Priority access to events"], full: true },
  { name: "11-seat classroom", price: "₦8,500", unit: "an hour", text: "For small classes and workshops.", features: ["LED television and whiteboard", "Unlimited fast WiFi", "Power supply", "Trainer's desk, water and snacks"] },
  { name: "35-seat meeting space", price: "₦18,000", unit: "an hour", text: "For meetings, training and events.", features: ["LED television", "Air conditioning", "Unlimited fast WiFi", "Power supply"] },
];

export default function WorkspacePage() {
  return (
    <>
      <PageHero
        title="A quiet place to work in Awka."
        image="/images/academy/life/gallery-1.webp"
        alt="The Digitanotion training room in Awka"
        actions={
          <>
            <a href="#spaces" className={primary}>
              See spaces and prices
            </a>
            <TextLink href={map}>Get directions</TextLink>
          </>
        }
      >
        <p>Book a desk for the day or a room by the hour, with steady power and fast internet.</p>
      </PageHero>
      <Section id="spaces" tone="mist" title="Choose your space">
        <ul className="border-t-2 border-ink">
          {spaces.map((s) => (
            <li key={s.name} className="reveal grid gap-6 border-b border-ink/10 py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <h3 className="text-2xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{s.text}</p>
              </div>
              <ul className="space-y-2 text-ink/75 md:col-span-4">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="md:col-span-4 md:text-right">
                <p>
                  <span className="text-3xl font-semibold tracking-tight">{s.price}</span> {s.unit}
                </p>
                {s.full ? (
                  <p className="mt-4 font-medium text-ink/65">Fully booked at the moment</p>
                ) : (
                  <a href={book(s.name)} target="_blank" rel="noopener" className={`${primary} mt-4`}>
                    Book on WhatsApp
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Where to find us">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo src="/images/academy/life/gallery-8.webp" alt="People working on laptops in the training room" className="reveal aspect-[4/3]" />
          <div className="text-lg leading-relaxed text-ink/75">
            <address className="not-italic">
              {contact.street}, opposite East-End Hotel, {contact.city}, {contact.state}
            </address>
            <p className="mt-3">{contact.hours}</p>
            <TextLink href={map} className="mt-6 text-primary">
              Open in Google Maps
            </TextLink>
          </div>
        </div>
      </Section>
      <Closing title="Ready to book?" action={{ label: "Book on WhatsApp", href: book("workspace") }} second={{ label: "Contact us", href: "/contact" }}>
        Tell us the day, the space and how many people are coming.
      </Closing>
    </>
  );
}
