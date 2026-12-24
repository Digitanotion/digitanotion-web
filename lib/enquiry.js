"use server";

import { asText, fieldsOf, forms, validate } from "@/modules/forms/definitions";
import { contact } from "@/modules/home/site";
import { sendEmail } from "./mail";

// Security and school enquiries went to this inbox before the redesign, and
// still do. Change a line here to move them.
const PREVIOUS_INBOX = "boscomunich@gmail.com";
const inbox = {
  project: contact.email,
  contact: contact.email,
  security: PREVIOUS_INBOX,
  school: PREVIOUS_INBOX,
};

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const page = (title, body) => `<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:32px 16px;background:#f6f5f5;font-family:Arial,sans-serif;color:#1c0f0d">
<div style="max-width:600px;margin:0 auto;padding:32px;background:#fff;border-top:4px solid #e11802">
<h1 style="margin:0 0 24px;font-size:22px">${title}</h1>${body}</div></body></html>`;

function teamEmail(kind, values) {
  const rows = fieldsOf(kind)
    .map((f) => [f.label, [].concat(values[f.name]).join(", ")])
    .filter(([, v]) => v)
    .map(
      ([label, v]) =>
        `<p style="margin:0 0 4px;font-size:13px;color:#6b5f5d">${escape(label)}</p>
<p style="margin:0 0 20px;font-size:16px;line-height:1.5;white-space:pre-wrap">${escape(v)}</p>`
    )
    .join("");
  return page(escape(`${forms[kind].subject}: ${values.name}`), rows);
}

function receipt(kind, values) {
  return page(
    escape(forms[kind].done),
    `<p style="font-size:16px;line-height:1.6">Hello ${escape(values.name.slice(0, 80))},</p>
<p style="font-size:16px;line-height:1.6">${escape(forms[kind].next)}</p>
<p style="font-size:16px;line-height:1.6">If it cannot wait, call or WhatsApp ${contact.phone}.</p>
<p style="font-size:16px;line-height:1.6">Digitanotion<br>${contact.email}</p>`
  );
}

/** Emails an enquiry to the team. Only reports success once it has been sent. */
export async function submitEnquiry(kind, input) {
  if (!Object.hasOwn(forms, kind)) return { ok: false };
  // People never see this field, so anything in it came from a bot.
  if (input?.website) return { ok: true };

  const { values, errors } = validate(kind, input);
  if (Object.keys(errors).length) return { ok: false, errors };

  try {
    await sendEmail(
      inbox[kind],
      `${forms[kind].subject}: ${values.company || values.school || values.name}`,
      teamEmail(kind, values),
      { replyTo: values.email, text: asText(kind, values) }
    );
  } catch {
    return { ok: false };
  }

  // The enquiry is already with the team, so a failed receipt is not a failure.
  await sendEmail(values.email, "We have your message - Digitanotion", receipt(kind, values), {
    replyTo: contact.email,
  }).catch(() => {});
  return { ok: true };
}
