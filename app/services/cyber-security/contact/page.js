import FormPage from "@/modules/forms/FormPage";

export const metadata = {
  title: "Ask for a Security Check",
  description:
    "Tell the CyBouncer team about your business and get help finding and fixing security gaps.",
};

export default function SecurityContactPage() {
  return (
    <FormPage
      kind="security"
      title="Find out where you are exposed."
      intro="Tell us about your business and what worries you. The CyBouncer team will suggest what to check first."
      steps={[
        "We contact you to understand your systems.",
        "You approve in writing what we may test, and when.",
        "We test, then explain what we found and how to fix it.",
      ]}
    >
      <p className="mt-8 max-w-md rounded-2xl bg-mist p-5 text-ink">
        <strong className="font-semibold">Under attack right now?</strong> Call us instead of
        filling in the form.
      </p>
    </FormPage>
  );
}
