"use client";

import { useState } from "react";
import { FiCheck, FiPlus } from "react-icons/fi";

/** Choose steps and see the total. Taking every step costs the full-course fee. */
export default function StepPicker({ title, modules, pricing, whatsapp }) {
  const [picked, setPicked] = useState([]);
  const money = (n) => `${pricing.currencySymbol}${n.toLocaleString("en-NG")}`;

  const all = picked.length === modules.length;
  const sum = modules.filter((m) => picked.includes(m.id)).reduce((t, m) => t + m.price, 0);
  const total = all ? pricing.fullCoursePrice : sum;
  const saving = modules.reduce((t, m) => t + m.price, 0) - pricing.fullCoursePrice;

  const toggle = (id) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const plan = all
    ? `All ${modules.length} steps (full course)`
    : modules
        .filter((m) => picked.includes(m.id))
        .map((m) => `Step ${m.order}: ${m.title} - ${money(m.price)}`)
        .join("\n");
  const message = whatsapp.messageTemplate
    .replace("{courseTitle}", title)
    .replace("{moduleList}", plan)
    .replace("{currency}", pricing.currencySymbol)
    .replace("{total}", total.toLocaleString("en-NG"));

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ol className="border-t-2 border-ink lg:col-span-8">
        {modules.map((m) => {
          const on = picked.includes(m.id);
          const missing = modules.filter(
            (x) => m.prerequisiteIds.includes(x.id) && !picked.includes(x.id)
          );
          return (
            <li key={m.id} className="border-b border-ink/10 py-6">
              <div className="flex items-start gap-4 sm:gap-6">
                <label className="flex flex-1 cursor-pointer items-start gap-4 sm:gap-6">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(m.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary ${
                      on ? "border-primary bg-primary text-white" : "border-ink/30 text-transparent"
                    }`}
                  >
                    <FiCheck />
                  </span>
                  <span>
                    <span className="block text-xl font-semibold text-ink">
                      {m.order}. {m.title}
                    </span>
                    <span className="mt-1 block max-w-prose leading-relaxed text-ink/70">
                      {m.summary}
                    </span>
                  </span>
                </label>
                <span className="shrink-0 font-semibold text-ink">{money(m.price)}</span>
              </div>
              <div className="pl-11 sm:pl-13">
                {on && missing.length > 0 && (
                  <p className="mt-3 text-sm font-medium text-primary">
                    This builds on {missing.length > 1 ? "steps" : "step"} {missing.map((x) => x.order).join(" and ")}. You can still
                    take it if you know that already.
                  </p>
                )}
                <details className="group mt-3">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-medium text-ink/75 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                    <FiPlus aria-hidden="true" className="transition-transform group-open:rotate-45" />
                    What you will learn
                  </summary>
                  <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-ink/75 marker:text-primary">
                    {m.whatYouWillLearn.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                    {m.labs.map((l) => (
                      <li key={l.title}>
                        Practice: {l.title}. {l.description}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="lg:col-span-4">
        <div className="rounded-3xl bg-mist p-7 lg:sticky lg:top-28">
          <h3 className="text-lg font-semibold text-ink">Full course</h3>
          <p className="mt-2 flex items-baseline gap-3">
            <span className="text-4xl font-semibold tracking-tight text-ink">
              {money(pricing.fullCoursePrice)}
            </span>
          </p>
          {saving > 0 && (
            <p className="mt-1 text-ink/70">{money(saving)} less than paying step by step.</p>
          )}
          <button
            type="button"
            aria-pressed={all}
            onClick={() => setPicked(all ? [] : modules.map((m) => m.id))}
            className="mt-5 w-full cursor-pointer rounded-full border border-ink/25 bg-white px-6 py-3 font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {all ? "Clear my choice" : "Choose the full course"}
          </button>

          <div aria-live="polite" className="mt-6 border-t border-ink/15 pt-6">
            {picked.length === 0 ? (
              <p className="text-ink/70">Or tick the steps you want to start with.</p>
            ) : (
              <>
                <p className="flex items-baseline justify-between text-ink">
                  <span>
                    {all ? "Full course" : `${picked.length} ${picked.length === 1 ? "step" : "steps"}`}
                  </span>
                  <span className="text-2xl font-semibold">{money(total)}</span>
                </p>
                {!all && sum >= pricing.fullCoursePrice && (
                  <p className="mt-2 text-sm font-medium text-primary">
                    The full course costs less than these steps.
                  </p>
                )}
              </>
            )}
          </div>
          {picked.length > 0 && (
            <a
              href={`https://wa.me/${whatsapp.phone}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener"
              className="mt-5 block rounded-full bg-primary px-6 py-3.5 text-center font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Send my plan on WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
