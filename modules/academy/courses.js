// The course list. Names, fees and durations come from each course's own
// data.json, so the catalogue can never disagree with the course page.
import backend from "./backend-engineer/data.json";
import computing from "./computing-essentials/data.json";
import cyber from "./cyber-foundations/data.json";
import data from "./data-analysis/data.json";
import design from "./product-design/data.json";
import frontend from "./web-frontend-engineering/data.json";
import fullstack from "./fullstack-web/data.json";
import hacking from "./ethical-hacking/data.json";
import mobile from "./mobile-app/data.json";
import soc from "./soc-analyst-1/data.json";
import web from "./web-fundamentals/data.json";

const entry = (slug, d) => ({
  href: `/academy/${slug}`,
  name: d.hero.title,
  text: d.hero.tagline,
  level: d.hero.level,
  duration: d.hero.durationLabel,
  format: d.location.typeLabel.replace(" Only", ""),
  fee: d.pricing.fullCoursePrice,
});

export const courseGroups = [
  {
    title: "Start here",
    note: "No experience needed",
    courses: [
      entry("computing-essentials", computing),
      entry("web-fundamentals", web),
      entry("cyber-foundations", cyber),
    ],
  },
  {
    title: "Software and data",
    note: "Build products and work with information",
    courses: [
      entry("fullstack-web", fullstack),
      entry("web-frontend-engineering", frontend),
      entry("backend-engineer", backend),
      entry("mobile-app", mobile),
      entry("product-design", design),
      entry("data-analysis", data),
    ],
  },
  {
    title: "Cybersecurity",
    note: "Take these after Cybersecurity Foundations",
    courses: [entry("soc-analyst-1", soc), entry("ethical-hacking", hacking)],
  },
];

export const allCourses = courseGroups.flatMap((g) => g.courses);
