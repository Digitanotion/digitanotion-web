import Link from "next/link";
import { contact, legalLinks } from "@/modules/home/site";
import { focus, wrap } from "@/modules/site/ui";

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A policy page. Each section is { title, body: [paragraph or list] }. */
export default function LegalPage({ path, title, summary, updated, sections }) {
  return (
    <article className={`${wrap} py-14 lg:py-20`}>
      <header className="max-w-3xl">
        <h1 className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-balance text-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75 md:text-xl">{summary}</p>
        <p className="mt-4 text-ink/65">Last updated {updated}</p>
      </header>
      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto">
            <ol className="border-t-2 border-ink">
              {sections.map((s) => (
                <li key={s.title} className="border-b border-ink/10">
                  <a href={`#${slug(s.title)}`} className={`block py-3 text-ink/75 transition-colors hover:text-primary ${focus}`}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div className="lg:col-span-8">
          {sections.map((s) => (
            <section key={s.title} id={slug(s.title)} className="mb-12 max-w-prose scroll-mt-28">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">{s.title}</h2>
              {s.body.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i} className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/75 marker:text-primary">
                    {b.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i} className="mt-4 leading-relaxed text-ink/75">
                    {b}
                  </p>
                )
              )}
            </section>
          ))}
          <section className="max-w-prose border-t-2 border-ink pt-6">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Questions</h2>
            <p className="mt-4 leading-relaxed text-ink/75">
              Write to{" "}
              <a href={`mailto:${contact.email}`} className={`font-semibold text-ink underline underline-offset-4 ${focus}`}>
                {contact.email}
              </a>
              , call {contact.phone}, or visit Digitanotion Limited, {contact.street}, {contact.city},{" "}
              {contact.state}, Nigeria.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {legalLinks
                .filter((l) => l.href !== path)
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:text-primary ${focus}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
