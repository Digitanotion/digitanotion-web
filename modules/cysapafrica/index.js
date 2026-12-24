import { Closing, LinkList, PageHero, Photo, RuledGrid, Section, TextLink, primary } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const COMMUNITY = "https://chat.whatsapp.com/LdIJKKrgsgA5g8GPNEaAwY?mode=gi_t";

const work = [
  { title: "Lessons in schools", text: "We visit secondary schools and teach students how to protect their accounts, spot scams and look out for each other online." },
  { title: "Staff training", text: "Cyber awareness sessions for school and university staff, in plain language." },
  { title: "Free mentorship", text: "A five-week remote programme for people starting out in cybersecurity, with hands-on practice." },
  { title: "A community", text: "A place to get daily safety tips, report scams, share job and internship openings, and meet others in the field." },
];

const reach = [
  ["15+", "schools visited"],
  ["1,500+", "students taught"],
  ["1,000+", "mentorship participants"],
  ["4", "African countries represented"],
];

const join = [
  { title: "Join the WhatsApp community", text: "Get daily tips and meet people learning cybersecurity.", href: COMMUNITY },
  { title: "Invite us to your school", text: "Tell us about your students and we'll arrange a visit.", href: "/contact" },
  { title: "Partner with us", text: "Help us reach more schools and communities.", href: "/contact" },
];

export default function CySAPAfricaPage() {
  return (
    <>
      <PageHero
        title="Teaching Africa to stay safe online."
        photo={photos.schoolHall}
        actions={
          <>
            <a href={COMMUNITY} target="_blank" rel="noopener" className={primary}>
              Join the community
            </a>
            <TextLink href="/contact">Invite us to your school</TextLink>
          </>
        }
      >
        <p>
          CySAP Africa, the Cybersecurity Awareness Project, is our free community programme. We
          teach students and the public how to protect themselves, and help new people enter the
          field.
        </p>
      </PageHero>
      <Section tone="mist" title="What we do">
        <RuledGrid items={work} />
      </Section>
      <Section
        title="Every October, we take cyber hygiene to secondary schools."
        intro="October is Cybersecurity Awareness Month. We visit schools and show students how to create strong passwords, spot scams and think before they click."
      >
        <div className="reveal grid gap-5 md:grid-cols-12 md:grid-rows-2">
          <Photo photo={photos.assembly} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:row-span-2" />
          <Photo photo={photos.listeningOutside} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[16/10] md:col-span-5 md:aspect-auto" />
          <Photo photo={photos.classroomVisit} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[16/10] md:col-span-5 md:aspect-auto" />
        </div>
      </Section>
      <Section tone="ink" title="Who we have reached so far">
        <dl className="reveal grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {reach.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-2 text-lg text-white/75">{label}</dt>
              <dd className="text-5xl font-semibold tracking-tight md:text-6xl">{n}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section
        tone="mist"
        title="Staff need it as much as students do."
        intro="We run cyber awareness training for staff, so the people who handle records, email and payments know what an attack looks like and what to do about it."
      >
        <div className="reveal grid gap-5 md:grid-cols-2">
          <Photo photo={photos.staffTraining} className="aspect-[16/10]" />
          <Photo photo={photos.staffGroup} className="aspect-[16/10]" />
        </div>
      </Section>
      <Section
        title="A community where young talents talk."
        intro="They meet to share what they are learning, ask questions, pass on opportunities and make friends in the field."
      >
        <div className="reveal grid gap-5 md:grid-cols-12">
          <Photo photo={photos.talents} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[3/2] md:col-span-7" />
          <Photo photo={photos.volunteers} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[4/5] md:col-span-5 md:aspect-auto" />
        </div>
      </Section>
      <Section tone="mist" title="Take part">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <LinkList items={join} />
          <Photo photo={photos.schoolStaff} className="reveal aspect-[4/3] lg:aspect-auto" />
        </div>
      </Section>
      <Closing
        title="Want to make security your career?"
        action={{ label: "See Cybersecurity Foundations", href: "/academy/cyber-foundations" }}
        second={{ label: "All courses", href: "/academy" }}
      >
        Our beginner course needs no experience, and you can pay one step at a time.
      </Closing>
    </>
  );
}
