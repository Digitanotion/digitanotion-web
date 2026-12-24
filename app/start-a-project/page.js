import FormPage from "@/modules/forms/FormPage";

export const metadata = {
  title: "Start a Project",
  description:
    "Tell Digitanotion about the website, app or software you need. Answer a few questions and get a plan and a quote.",
};

// Service pages link here with ?need=... so the right answer is already chosen.
const needs = {
  website: "Website",
  "web-app": "Web app or portal",
  "mobile-app": "Mobile app",
  software: "Business software",
  design: "Design only",
};

export default async function StartAProjectPage({ searchParams }) {
  const { need } = await searchParams;
  return (
    <FormPage
      kind="project"
      title="Tell us what you want to build."
      intro="You don't need technical words or a finished plan. Answer what you can and we'll work out the rest together."
      steps={[
        "We read your answers and contact you to talk them through.",
        "You get a plan and a quote for the full project.",
        "The work is split into phases, and you pay to start each one.",
      ]}
      initial={{ need: Object.hasOwn(needs, need ?? "") ? needs[need] : undefined }}
    />
  );
}
