// The design pieces every page is built from. Server components only: nothing
// here ships JavaScript to the visitor.
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiPlus } from "react-icons/fi";
import StructuredData from "@/components/StructuredData";
import { SITE_URL } from "@/modules/home/site";

export const wrap = "mx-auto max-w-7xl px-5 lg:px-10";
export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
export const button = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-colors ${focus}`;
export const primary = `${button} bg-primary text-white hover:bg-ink focus-visible:outline-primary`;
export const outline = `${button} border border-ink/20 text-ink hover:border-ink`;
export const onDark = `${button} bg-white text-ink hover:bg-flame`;
export const h2 =
  "text-4xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl";

const isExternal = (href) => href.startsWith("http");
export const linkProps = (href) =>
  isExternal(href) ? { href, target: "_blank", rel: "noopener" } : { href };

export function TextLink({ href, children, className = "" }) {
  const Icon = isExternal(href) ? FiArrowUpRight : FiArrowRight;
  return (
    <Link
      {...linkProps(href)}
      className={`group inline-flex items-center gap-2 font-semibold underline decoration-current/30 underline-offset-8 transition-colors hover:decoration-current ${focus} ${className}`}
    >
      {children}
      <Icon aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** Opens every inner page. Pass a photo (see photos.js) to show beside the words. */
export function PageHero({ title, children, actions, photo, image, alt, crumb }) {
  const pic = photo || (image && { src: image, alt });
  return (
    <section className="bg-white">
      <div
        className={`${wrap} grid items-center gap-12 py-14 lg:py-20 ${
          pic ? "lg:grid-cols-12" : ""
        }`}
      >
        <div className={pic ? "lg:col-span-7" : "max-w-4xl"}>
          {crumb && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <Link
                href={crumb.href}
                className={`font-medium text-ink/65 underline decoration-ink/20 underline-offset-4 hover:text-primary ${focus}`}
              >
                {crumb.label}
              </Link>
            </nav>
          )}
          <h1 className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-balance text-ink sm:text-6xl">
            {title}
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/75 md:text-xl">
            {children}
          </div>
          {actions && (
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              {actions}
            </div>
          )}
        </div>
        {pic && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist lg:col-span-5 lg:aspect-[4/5] lg:max-h-[34rem] lg:w-full">
            <Image
              src={pic.src}
              alt={pic.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className={`object-cover ${pic.position || ""}`}
            />
          </div>
        )}
      </div>
    </section>
  );
}

const tones = {
  white: "bg-white text-ink",
  mist: "bg-mist text-ink",
  ink: "bg-ink text-white",
};

export function Section({ tone = "white", id, title, intro, children }) {
  return (
    <section id={id} className={`scroll-mt-18 py-16 lg:py-24 ${tones[tone]}`}>
      <div className={wrap}>
        {title && (
          <header className="reveal mb-12 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:items-end">
            <h2 className={`${h2} ${intro ? "lg:col-span-7" : "lg:col-span-9"}`}>{title}</h2>
            {intro && (
              <p
                className={`max-w-prose text-lg leading-relaxed lg:col-span-5 ${
                  tone === "ink" ? "text-white/75" : "text-ink/75"
                }`}
              >
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

const columns = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Short facts under a rule: [{ title, text }]. */
export function RuledGrid({ items, cols = 4, dark }) {
  return (
    <ul className={`reveal grid gap-x-10 gap-y-10 ${columns[cols]}`}>
      {items.map((item) => (
        <li key={item.title} className={`border-t-2 pt-5 ${dark ? "border-white" : "border-ink"}`}>
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className={`mt-2 leading-relaxed ${dark ? "text-white/70" : "text-ink/70"}`}>
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** A list of places to go next: [{ title, text, href, note }]. */
export function LinkList({ items }) {
  return (
    <ul className="reveal border-t-2 border-ink">
      {items.map((item) => (
        <li key={item.title} className="border-b border-ink/10">
          <Link {...linkProps(item.href)} className={`group flex items-start gap-6 py-6 ${focus}`}>
            <span className="flex-1">
              <span className="block text-xl font-semibold text-ink transition-colors group-hover:text-primary">
                {item.title}
              </span>
              <span className="mt-1 block max-w-2xl leading-relaxed text-ink/70">{item.text}</span>
            </span>
            {item.note && (
              <span className="mt-1 hidden shrink-0 text-sm text-ink/65 sm:block">{item.note}</span>
            )}
            <FiArrowRight
              aria-hidden="true"
              className="mt-1.5 shrink-0 text-xl text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-primary"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Work that happens in order. Numbered because the order matters. */
export function Steps({ items, dark }) {
  return (
    <ol className={`reveal border-t-2 ${dark ? "border-white" : "border-ink"}`}>
      {items.map((s, i) => (
        <li
          key={s.title}
          className={`grid gap-x-8 gap-y-1 border-b py-6 sm:grid-cols-[3rem_16rem_1fr] ${
            dark ? "border-white/15" : "border-ink/10"
          }`}
        >
          <span className={`font-semibold ${dark ? "text-flame" : "text-primary"}`}>{i + 1}</span>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className={`max-w-prose leading-relaxed ${dark ? "text-white/70" : "text-ink/70"}`}>
            {s.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Photo({ photo, src, alt, className = "", sizes = "(min-width: 1024px) 50vw, 100vw" }) {
  const pic = photo || { src, alt };
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-mist ${className}`}>
      <Image src={pic.src} alt={pic.alt} fill sizes={sizes} className={`object-cover ${pic.position || ""}`} />
    </div>
  );
}

/** Questions on the page, and the same questions for search engines. */
export function Faq({ items, title = "Common questions", schema = true }) {
  return (
    <section className="bg-white py-16 lg:py-24">
      {schema && (
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <h2 className={`${h2} text-ink lg:col-span-5`}>{title}</h2>
        <div className="border-t-2 border-ink lg:col-span-7">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-ink/10">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink hover:text-primary [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <h3>{f.q}</h3>
                <FiPlus
                  aria-hidden="true"
                  className="shrink-0 text-xl transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The red close at the foot of a page: one question, one main action. */
export function Closing({ title, children, action, second }) {
  return (
    <section className="bg-primary py-16 text-white lg:py-24">
      <div className={`${wrap} flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between`}>
        <div className="reveal max-w-3xl">
          <h2 className={h2}>{title}</h2>
          {children && <p className="mt-5 max-w-prose text-lg leading-relaxed">{children}</p>}
        </div>
        <div className="flex shrink-0 flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <Link {...linkProps(action.href)} className={`${button} bg-white text-ink hover:bg-ink hover:text-white`}>
            {action.label}
          </Link>
          {second && <TextLink href={second.href}>{second.label}</TextLink>}
        </div>
      </div>
    </section>
  );
}

/** Tells search engines what a service page offers and who offers it. */
export function ServiceSchema({ name, description, path }) {
  return (
    <StructuredData
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${SITE_URL}${path}`,
        areaServed: { "@type": "Country", name: "Nigeria" },
        provider: { "@id": `${SITE_URL}/#organization` },
      }}
    />
  );
}
