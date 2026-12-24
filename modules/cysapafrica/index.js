import { Closing, LinkList, PageHero, Photo, RuledGrid, Section, TextLink, primary } from "@/modules/site/ui";

const COMMUNITY = "https://chat.whatsapp.com/LdIJKKrgsgA5g8GPNEaAwY?mode=gi_t";

const work = [
  { title: "Lessons in schools", text: "We visit schools and teach students how to protect their accounts, spot scams and look out for each other online." },
  { title: "Free mentorship", text: "A five-week remote programme for people starting out in cybersecurity, with hands-on practice." },
  { title: "Daily advice", text: "Short, practical safety tips shared with the public for free." },
  { title: "A community", text: "A place to report scams, share job and internship openings, and meet others in the field." },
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
        image="/images/home/tech6.webp"
        alt="Young people in Digitanotion shirts during a group session"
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
      <Section title="Take part">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <LinkList items={join} />
          <Photo src="/images/academy/life/gallery-5.webp" alt="An instructor teaching a cybersecurity class" className="reveal aspect-[4/3] lg:aspect-auto" />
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
