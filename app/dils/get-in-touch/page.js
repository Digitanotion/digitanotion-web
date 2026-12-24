import FormPage from "@/modules/forms/FormPage";

export const metadata = {
  title: "Bring DILS to Your School",
  description: "Contact Digitanotion about running Innovation Labs in your school.",
};

export default function DILSContactPage() {
  return (
    <FormPage
      kind="school"
      title="Bring Innovation Labs to your school."
      intro="Tell us about your school and what you'd like your students to learn."
      steps={[
        "We talk through your timetable and your students' level.",
        "You choose a plan and the days that suit you.",
        "Our trainers come to your school and teach.",
      ]}
    />
  );
}
