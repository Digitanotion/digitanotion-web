import { PORTAL_URL, contact } from "@/modules/home/site";
import { Closing, LinkList, PageHero, Section, TextLink, primary } from "@/modules/site/ui";

const share = `mailto:${contact.email}?subject=${encodeURIComponent("My Digitanotion Academy story")}`;

const links = [
  { title: "Your certificates", text: "Sign in to the student portal to find them.", href: `${PORTAL_URL}/login` },
  { title: "Get real experience", text: "Apply for Tech6Project, our six-month internship.", href: "/tech6project" },
  { title: "Learn something new", text: "See the courses you can take next.", href: "/academy" },
];

export default function AlumniPage() {
  return (
    <>
      <PageHero
        title="You finished the course. You're still one of us."
        image="/images/academy/life/gallery-8.webp"
        alt="Students in class at Digitanotion Academy, talking through a question"
        actions={
          <>
            <a href={share} className={primary}>
              Share your story
            </a>
            <TextLink href="/academy">See all courses</TextLink>
          </>
        }
      >
        <p>If you trained with Digitanotion Academy, tell us what you are doing now. We&apos;d love to share it here, with your permission.</p>
      </PageHero>
      <Section tone="mist" title="Useful for graduates">
        <LinkList items={links} />
      </Section>
      <Closing title="Want to hire our graduates?" action={{ label: "Contact us", href: "/contact" }}>
        Tell us the skills you need and we&apos;ll put you in touch with people who have them.
      </Closing>
    </>
  );
}
