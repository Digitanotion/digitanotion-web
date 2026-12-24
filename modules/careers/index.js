import { contact } from "@/modules/home/site";
import { principles } from "@/modules/home/home-data";
import { Closing, LinkList, PageHero, RuledGrid, Section, TextLink, primary } from "@/modules/site/ui";

const mail = (subject) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

const ways = [
  { title: "Tech6Project internship", text: "Six months on a real product with mentors, for graduates and career changers. Cohort 4 has closed; ask us about the next one.", href: "/tech6project" },
  { title: "Train first", text: "Students who score 70% or more in their capstone can qualify for an internship.", href: "/academy" },
  { title: "Introduce yourself", text: "Email your CV and links to your work. Tell us what you'd like to do here.", href: mail("Working at Digitanotion") },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Do work that matters close to home."
        image="/images/home/team.webp"
        alt="The Digitanotion team wearing branded shirts"
        actions={
          <>
            <a href={mail("Working at Digitanotion")} className={primary}>
              Send us your CV
            </a>
            <TextLink href="/tech6project">About the internship</TextLink>
          </>
        }
      >
        <p>
          We build software, protect businesses and teach people, all from Awka. If you want to do
          that work and pass it on, we&apos;d like to hear from you.
        </p>
      </PageHero>
      <Section tone="mist" title="Three ways in">
        <LinkList items={ways} />
      </Section>
      <Section title="What we look for in how you work">
        <RuledGrid items={principles.map((p) => ({ title: p.name, text: p.text }))} />
      </Section>
      <Closing title="See what we do first." action={{ label: "About Digitanotion", href: "/about" }} second={{ label: "Our services", href: "/services" }} />
    </>
  );
}
