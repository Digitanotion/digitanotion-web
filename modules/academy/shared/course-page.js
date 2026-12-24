import Link from "next/link";
import { REGISTER_URL } from "@/modules/home/site";
import { Closing, Faq, PageHero, Section, TextLink, primary, wrap } from "@/modules/site/ui";
import Capstone from "../Capstone";
import { allCourses } from "../courses";
import StepPicker from "./step-picker";

/**
 * Every Academy course page. All of the words, fees and dates come from the
 * course's data.json. Courses whose modules have a price can be bought step by
 * step; the others are taken whole.
 */
export default function CoursePage({ data }) {
  const { hero, location, pricing, modules, certificates, learningOutcomes } = data;
  const money = (n) => `${pricing.currencySymbol}${n.toLocaleString("en-NG")}`;
  const bySteps = modules.every((m) => m.price);
  const lowest = bySteps && Math.min(...modules.map((m) => m.price));
  const whatsapp = `https://wa.me/${data.whatsapp.phone}?text=${encodeURIComponent(
    `Hi! I'm interested in the ${hero.title} course. How do I get started?`
  )}`;

  const facts = [
    ["Fee", money(pricing.fullCoursePrice), bySteps && `or start from ${money(lowest)}`],
    ["Length", hero.durationLabel, hero.labCountLabel],
    ["Level", hero.level],
    ["Class", location.typeLabel, data.cohorts.nextStartLabel],
  ];

  return (
    <>
      <PageHero
        title={hero.title}
        photo={allCourses.find((c) => c.name === hero.title)?.photo}
        crumb={{ href: "/academy", label: "All courses" }}
        actions={
          <>
            {bySteps ? (
              <a href="#choose-how-you-start" className={primary}>
                Choose how to start
              </a>
            ) : (
              <a href={REGISTER_URL} className={primary}>
                Register for this course
              </a>
            )}
            <TextLink href={whatsapp}>Ask a question on WhatsApp</TextLink>
          </>
        }
      >
        <p>{hero.tagline}</p>
      </PageHero>

      <section aria-label="Course facts" className="bg-white pb-16 lg:pb-24">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 lg:grid-cols-4 lg:gap-x-10 lg:px-10">
          {facts.map(([label, value, note]) => (
            <div key={label} className="border-t-2 border-ink pt-4">
              <dt className="text-ink/65">{label}</dt>
              <dd className="mt-1 text-xl font-semibold text-ink md:text-2xl">{value}</dd>
              {note && <dd className="mt-1 text-ink/70">{note}</dd>}
            </div>
          ))}
        </dl>
      </section>

      <Section tone="ink" title="What you will be able to do">
        <ul className="reveal grid gap-x-10 gap-y-0 md:grid-cols-2">
          {learningOutcomes.map((o) => (
            <li key={o} className="border-t border-white/15 py-5 text-lg leading-relaxed text-white/85">
              {o}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="choose-how-you-start"
        title={bySteps ? "Take it all, or one step at a time" : "What you will learn"}
        intro={
          bySteps
            ? "Pay for the full course and save, or start with the steps you can afford today and add more later. Every step earns its own certificate."
            : "Each part builds on the one before it, and you practise as you go."
        }
      >
        {bySteps ? (
          <StepPicker
            title={hero.title}
            modules={modules}
            pricing={pricing}
            whatsapp={data.whatsapp}
          />
        ) : (
          <ol className="border-t-2 border-ink">
            {modules.map((m) => (
              <li key={m.id} className="grid gap-x-10 gap-y-4 border-b border-ink/10 py-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="text-xl font-semibold text-ink md:text-2xl">
                    {m.order}. {m.title}
                  </h3>
                  <p className="mt-2 max-w-prose leading-relaxed text-ink/70">{m.summary}</p>
                  {m.durationLabel && <p className="mt-3 font-medium text-ink">{m.durationLabel}</p>}
                </div>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-ink/75 marker:text-primary lg:col-span-7">
                  {m.whatYouWillLearn.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </Section>

      <section className="bg-white pb-16 lg:pb-24">
        <div className={wrap}>
          <Capstone />
        </div>
      </section>

      <Section tone="mist" title="Before you join">
        <dl className="reveal grid gap-10 md:grid-cols-3">
          <div>
            <dt className="text-xl font-semibold">What you need to know</dt>
            <dd className="mt-3 leading-relaxed text-ink/75">{data.beforeYouStart}</dd>
          </div>
          <div>
            <dt className="text-xl font-semibold">Where and when</dt>
            <dd className="mt-3 leading-relaxed text-ink/75">
              {location.onsiteDetails}.
              {location.onlineDetails && <> {location.onlineDetails}</>}
            </dd>
            <dd className="mt-2 leading-relaxed text-ink/75">{location.scheduleLabel}.</dd>
          </div>
          <div>
            <dt className="text-xl font-semibold">Your certificate</dt>
            <dd className="mt-3 leading-relaxed text-ink/75">
              {certificates.fullCourseCertificateLabel}. {certificates.fullCourseCertificateNote}
            </dd>
          </div>
        </dl>
      </Section>

      <Faq items={data.faqs.map((f) => ({ q: f.question, a: f.answer }))} schema={false} />

      <Closing
        title={`Ready to start ${hero.title}?`}
        action={{ label: "Register now", href: REGISTER_URL }}
        second={{ label: "See all courses", href: "/academy" }}
      >
        Create your student account on the Academy portal to register. Please read the{" "}
        <Link href="/terms/academy" className="font-semibold underline underline-offset-4">
          Academy terms
        </Link>{" "}
        before you pay.
      </Closing>
    </>
  );
}
