import { Closing, PageHero, RuledGrid, Section, TextLink, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const sponsor = `https://wa.me/2348073735836?text=${encodeURIComponent("Hello! I'm interested in sponsoring students at Digitanotion Academy.")}`;

const facts = [
  { title: "20 places filled", text: "Ten in Cybersecurity and ten in Data Analysis." },
  { title: "Closed 13 April 2026", text: "Everyone selected was contacted by email or phone." },
  { title: "Onsite and online", text: "Students learned in Awka or joined from elsewhere." },
];

export default function ScholarshipPage() {
  return (
    <>
      <PageHero
        title="The 2026 scholarship has closed."
        photo={photos.applause}
        actions={
          <>
            <a href={sponsor} target="_blank" rel="noopener" className={primary}>
              Sponsor a student
            </a>
            <TextLink href="/academy">See our courses</TextLink>
          </>
        }
      >
        <p>Digitanotion Academy, with CySAP Africa and Team Sync, offered free places to people starting in tech. Thank you to everyone who applied.</p>
      </PageHero>
      <Section tone="mist" title="How it went">
        <RuledGrid items={facts} cols={3} />
      </Section>
      <Closing title="Can't wait for the next one?" action={{ label: "See courses", href: "/academy" }} second={{ label: "Contact us", href: "/contact" }}>
        Many of our courses can be paid for one step at a time.
      </Closing>
    </>
  );
}
