"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { submitEnquiry } from "@/lib/enquiry";
import { contact } from "@/modules/home/site";
import { asText, fieldsOf, forms, validate } from "./definitions";

const control =
  "w-full rounded-xl border bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink/45 transition-colors hover:border-ink focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary";
const edge = (error) => (error ? "border-primary" : "border-ink/25");

function Field({ field: f, error, initial }) {
  const id = `field-${f.name}`;
  const described = [f.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ");
  const aria = {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": described || undefined,
  };
  const label = (
    <>
      {f.label}
      {!f.required && <span className="font-normal text-ink/60"> (optional)</span>}
    </>
  );
  const notes = (
    <>
      {f.help && (
        <p id={`${id}-help`} className="mt-1 text-sm text-ink/65">
          {f.help}
        </p>
      )}
    </>
  );
  const problem = error && (
    <p id={`${id}-error`} className="mt-2 text-sm font-medium text-primary">
      {error}
    </p>
  );
  const width = f.half ? "" : "sm:col-span-2";

  if (f.type === "checks" || f.type === "radios") {
    return (
      <fieldset className={width} {...aria}>
        <legend className="font-medium text-ink">{label}</legend>
        {notes}
        <div className="mt-3 flex flex-wrap gap-2.5">
          {f.options.map((o) => (
            <label
              key={o}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-ink transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${edge(error)}`}
            >
              <input
                type={f.type === "checks" ? "checkbox" : "radio"}
                name={f.name}
                value={o}
                defaultChecked={o === initial}
                className="sr-only"
              />
              {o}
            </label>
          ))}
        </div>
        {problem}
      </fieldset>
    );
  }

  const shared = { id, name: f.name, className: `mt-2 ${control} ${edge(error)}`, ...aria };
  return (
    <div className={width}>
      <label htmlFor={id} className="font-medium text-ink">
        {label}
      </label>
      {notes}
      {f.type === "textarea" ? (
        <textarea rows={5} maxLength={4000} placeholder={f.placeholder} {...shared} />
      ) : f.type === "select" ? (
        <select defaultValue={initial || ""} {...shared}>
          <option value="">Choose one</option>
          {f.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          type={f.type || "text"}
          maxLength={200}
          placeholder={f.placeholder}
          autoComplete={f.autoComplete}
          {...shared}
        />
      )}
      {problem}
    </div>
  );
}

/** One form for every enquiry. `initial` can pre-choose an answer by name. */
export default function EnquiryForm({ kind, initial = {} }) {
  const def = forms[kind];
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | failed | sent
  const [answers, setAnswers] = useState("");
  const statusRef = useRef(null);

  useEffect(() => {
    if (state === "sent" || state === "failed") statusRef.current?.focus();
  }, [state]);

  function showErrors(form, found) {
    setErrors(found);
    const first = [...fieldsOf(kind).map((f) => f.name), "consent"].find((n) => found[n]);
    const el = form.elements[first];
    (el?.focus ? el : el?.[0])?.focus();
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const input = { consent: data.has("consent"), website: data.get("website") };
    for (const f of fieldsOf(kind)) {
      input[f.name] = f.type === "checks" ? data.getAll(f.name) : data.get(f.name) || "";
    }

    const { values, errors: found } = validate(kind, input);
    if (Object.keys(found).length) {
      setState("idle");
      return showErrors(form, found);
    }

    setErrors({});
    setState("sending");
    setAnswers(asText(kind, values));
    const result = await submitEnquiry(kind, input).catch(() => ({ ok: false }));
    if (result.errors) {
      setState("idle");
      return showErrors(form, result.errors);
    }
    setState(result.ok ? "sent" : "failed");
  }

  if (state === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-3xl bg-mist p-8 outline-none md:p-12">
        <h2 className="text-3xl font-semibold tracking-tight text-ink">{def.done}</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/75">{def.next}</p>
        <p className="mt-6 text-ink/75">
          Need us sooner? Call or WhatsApp{" "}
          <a href={contact.phoneHref} className="font-semibold text-ink underline underline-offset-4">
            {contact.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-14">
      {def.groups.map((g, i) => (
        <div key={i}>
          {g.title && (
            <h2 className="mb-7 border-t-2 border-ink pt-5 text-2xl font-semibold tracking-tight text-ink">
              {g.title}
            </h2>
          )}
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {g.fields.map((f) => (
              <Field key={f.name} field={f} error={errors[f.name]} initial={initial[f.name]} />
            ))}
          </div>
        </div>
      ))}

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-ink/75">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-primary"
          />
          <span>
            Digitanotion may use these details to reply to me, as explained in the{" "}
            <Link href="/privacy" target="_blank" className="font-medium text-ink underline underline-offset-4">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-sm font-medium text-primary">
            {errors.consent}
          </p>
        )}

        {state === "failed" && (
          <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 rounded-2xl border-2 border-primary p-6 text-ink outline-none">
            <p className="font-semibold">Your message did not send.</p>
            <p className="mt-1 text-ink/75">
              Your answers are still here. Try again, or{" "}
              <a
                href={`https://wa.me/2348073735836?text=${encodeURIComponent(answers.slice(0, 1500))}`}
                target="_blank"
                rel="noopener"
                className="font-semibold text-ink underline underline-offset-4"
              >
                send them on WhatsApp
              </a>
              .
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={state === "sending"}
          className="mt-8 w-full cursor-pointer rounded-full bg-primary px-8 py-4 font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          {state === "sending" ? "Sending..." : def.submit}
        </button>
      </div>
    </form>
  );
}
