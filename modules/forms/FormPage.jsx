import { contact } from "@/modules/home/site";
import { focus, wrap } from "@/modules/site/ui";
import EnquiryForm from "./EnquiryForm";

/** A form page: why you are here and what happens next, beside the questions. */
export default function FormPage({ kind, title, intro, steps, initial, children }) {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h1 className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-balance text-ink sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink/75">{intro}</p>
            {steps && (
              <>
                <h2 className="mt-10 text-lg font-semibold text-ink">What happens next</h2>
                <ol className="mt-4 max-w-md border-t border-ink/15">
                  {steps.map((s, i) => (
                    <li key={s} className="flex gap-5 border-b border-ink/10 py-4 text-ink/75">
                      <span className="font-semibold text-primary">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </>
            )}
            {children}
            <p className="mt-8 text-ink/75">
              Prefer to talk?{" "}
              <a href={contact.whatsapp} target="_blank" rel="noopener" className={`font-semibold text-ink underline underline-offset-4 ${focus}`}>
                WhatsApp us
              </a>{" "}
              or call{" "}
              <a href={contact.phoneHref} className={`font-semibold text-ink underline underline-offset-4 ${focus}`}>
                {contact.phone}
              </a>
              .
            </p>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <EnquiryForm kind={kind} initial={initial} />
        </div>
      </div>
    </section>
  );
}
