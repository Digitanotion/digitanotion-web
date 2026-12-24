// Every enquiry form on the site. The page draws these questions, and the
// server checks the answers against the same list before sending the email.

const NAME = { name: "name", label: "Your name", required: true, half: true, autoComplete: "name" };
const EMAIL = { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" };
const PHONE = { name: "phone", label: "Phone or WhatsApp", type: "tel", required: true, half: true, autoComplete: "tel" };

export const forms = {
  project: {
    subject: "New project",
    submit: "Send my project",
    done: "Thank you. We have your project.",
    next: "Someone from our team will read it and contact you to talk it through. After that you get a plan and a quote.",
    groups: [
      {
        title: "Your project",
        fields: [
          {
            name: "need",
            label: "What do you need?",
            help: "Choose all that apply.",
            type: "checks",
            required: true,
            options: [
              "Website",
              "Web app or portal",
              "Mobile app",
              "Business software",
              "Design only",
              "Improve something I already have",
              "Not sure yet",
            ],
          },
          {
            name: "goal",
            label: "What should it do for you?",
            help: "Tell us about your business and the problem you want to solve. Plain words are fine.",
            type: "textarea",
            required: true,
            min: 20,
          },
          { name: "users", label: "Who will use it?", placeholder: "Customers, staff, students...", required: true },
          {
            name: "features",
            label: "What must it have on the first day?",
            help: "For example online payment, bookings, staff accounts or reports.",
            type: "textarea",
          },
          {
            name: "existing",
            label: "What do you already have?",
            type: "checks",
            options: [
              "Logo and brand colours",
              "Designs",
              "Text and photos",
              "Domain name or hosting",
              "A working website or app",
              "Nothing yet",
            ],
          },
          {
            name: "links",
            label: "Links we should look at",
            help: "Your current website, or others you like.",
            placeholder: "example.com",
          },
        ],
      },
      {
        title: "Time and budget",
        fields: [
          {
            name: "timeline",
            label: "When do you need it?",
            type: "radios",
            required: true,
            options: ["As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "No fixed date"],
          },
          {
            name: "budget",
            label: "What is your budget?",
            help: "A rough range helps us suggest something you can afford.",
            type: "radios",
            required: true,
            options: [
              "Under ₦500,000",
              "₦500,000 to ₦1 million",
              "₦1 million to ₦3 million",
              "₦3 million to ₦10 million",
              "Above ₦10 million",
              "Not sure, please advise me",
            ],
          },
          {
            name: "decision",
            label: "Who approves the project?",
            type: "radios",
            options: ["I do", "I do, with others", "Someone else"],
          },
        ],
      },
      {
        title: "How to reach you",
        fields: [
          NAME,
          { name: "company", label: "Business or organisation", half: true, autoComplete: "organization" },
          EMAIL,
          PHONE,
          {
            name: "channel",
            label: "How should we contact you?",
            type: "radios",
            required: true,
            options: ["WhatsApp", "Phone call", "Email"],
          },
          {
            name: "source",
            label: "How did you hear about us?",
            type: "select",
            options: ["Google search", "Facebook or Instagram", "LinkedIn or X", "A friend or client", "An event or school visit", "Other"],
          },
        ],
      },
    ],
  },

  contact: {
    subject: "New message",
    submit: "Send message",
    done: "Thank you. We have your message.",
    next: "We reply during office hours, Monday to Friday, 9am to 4pm.",
    groups: [
      {
        fields: [
          {
            name: "topic",
            label: "What is it about?",
            type: "select",
            required: true,
            options: ["Academy courses", "Help with something you built", "Workspace booking", "Partnership", "Privacy or my data", "Something else"],
          },
          NAME,
          EMAIL,
          { ...PHONE, required: false, half: false },
          { name: "message", label: "Your message", type: "textarea", required: true, min: 10 },
        ],
      },
    ],
  },

  security: {
    subject: "New security request",
    submit: "Ask for a security check",
    done: "Thank you. We have your request.",
    next: "A member of the security team will contact you to agree what to check. We never test a system without written permission from its owner.",
    groups: [
      {
        title: "What you need",
        fields: [
          {
            name: "urgency",
            label: "How urgent is it?",
            type: "radios",
            required: true,
            options: ["We are under attack now", "This week", "This month", "Planning ahead"],
          },
          {
            name: "services",
            label: "What would you like help with?",
            help: "Choose all that apply.",
            type: "checks",
            required: true,
            options: [
              "Security testing",
              "Monitoring",
              "Responding to an attack",
              "Staff awareness training",
              "Website or app security",
              "Security in software development",
              "Not sure yet",
            ],
          },
          {
            name: "description",
            label: "What is worrying you?",
            help: "Please do not include passwords or customer data.",
            type: "textarea",
            required: true,
            min: 20,
          },
          { name: "incident", label: "Have you been attacked before?", type: "radios", options: ["Yes", "No", "Not sure"] },
          {
            name: "compliance",
            label: "Any rules you must meet?",
            type: "select",
            options: ["None", "Nigeria Data Protection Act", "GDPR", "HIPAA", "PCI DSS", "SOC 2", "ISO 27001", "More than one", "Not sure"],
          },
        ],
      },
      {
        title: "About your business",
        fields: [
          NAME,
          { name: "company", label: "Business name", required: true, half: true, autoComplete: "organization" },
          EMAIL,
          PHONE,
          {
            name: "size",
            label: "How many staff?",
            type: "select",
            required: true,
            half: true,
            options: ["1 to 10", "11 to 50", "51 to 200", "201 to 500", "More than 500"],
          },
          {
            name: "industry",
            label: "Industry",
            type: "select",
            required: true,
            half: true,
            options: ["Technology", "Finance and banking", "Healthcare", "Online shopping", "Education", "Government", "Manufacturing", "Other"],
          },
        ],
      },
    ],
  },

  school: {
    subject: "New DILS enquiry",
    submit: "Send enquiry",
    done: "Thank you. We have your enquiry.",
    next: "We will contact you to talk about your timetable, your students and the plan that fits.",
    groups: [
      {
        title: "Your school",
        fields: [
          { name: "school", label: "School name", required: true, autoComplete: "organization" },
          {
            name: "students",
            label: "How many students?",
            type: "select",
            required: true,
            half: true,
            options: ["1 to 20", "21 to 54", "55 to 100", "More than 100"],
          },
          {
            name: "term",
            label: "When would you like to start?",
            type: "select",
            required: true,
            half: true,
            options: ["First term (September)", "Second term (January)", "Third term (April)", "Next school year", "We are flexible"],
          },
          {
            name: "tracks",
            label: "What should students learn?",
            type: "checks",
            required: true,
            options: ["Web development and coding", "Artificial intelligence", "Cybersecurity", "Not sure yet"],
          },
        ],
      },
      {
        title: "About you",
        fields: [
          NAME,
          {
            name: "role",
            label: "Your role",
            type: "select",
            required: true,
            half: true,
            options: ["Proprietor or director", "Principal or head teacher", "Teacher", "ICT coordinator", "Administrator", "Board member", "Other"],
          },
          EMAIL,
          PHONE,
          { name: "message", label: "Anything else we should know?", type: "textarea" },
        ],
      },
    ],
  },
};

export const fieldsOf = (kind) => forms[kind].groups.flatMap((g) => g.fields);

/** Checks the answers. Returns clean values and a message for each problem. */
export function validate(kind, input = {}) {
  const values = {};
  const errors = {};
  for (const f of fieldsOf(kind)) {
    const raw = input[f.name];
    if (f.type === "checks") {
      const picked = (Array.isArray(raw) ? raw : []).filter((v) => f.options.includes(v));
      values[f.name] = picked;
      if (f.required && !picked.length) errors[f.name] = "Choose at least one.";
      continue;
    }
    const value = typeof raw === "string" ? raw.trim().slice(0, 4000) : "";
    values[f.name] = value;
    if (!value) {
      if (f.required) errors[f.name] = f.options ? "Choose one." : "Please fill this in.";
    } else if (f.options && !f.options.includes(value)) {
      errors[f.name] = "Choose one from the list.";
    } else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      errors[f.name] = "Check this email address.";
    } else if (f.type === "tel" && value.replace(/\D/g, "").length < 7) {
      errors[f.name] = "Check this phone number.";
    } else if (f.min && value.length < f.min) {
      errors[f.name] = "Please tell us a little more.";
    }
  }
  if (input.consent !== true) errors.consent = "Please tick this box so we can reply to you.";
  return { values, errors };
}

/** The answers as plain text, for WhatsApp and the text version of the email. */
export function asText(kind, values) {
  return fieldsOf(kind)
    .map((f) => [f.label, [].concat(values[f.name] ?? []).join(", ")])
    .filter(([, v]) => v)
    .map(([label, v]) => `${label}\n${v}`)
    .join("\n\n");
}
