// The course list. Names, fees and durations come from each course's own
// data.json, so the catalogue can never disagree with the course page.
import { photos } from "@/modules/site/photos";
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

const entry = (slug, d, photo) => ({
  photo,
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
      entry("computing-essentials", computing, photos.listening),
      entry("web-fundamentals", web, photos.class),
      entry("cyber-foundations", cyber, photos.instructor),
    ],
  },
  {
    title: "Software and data",
    note: "Build products and work with information",
    courses: [
      entry("fullstack-web", fullstack, photos.sharing),
      entry("web-frontend-engineering", frontend, photos.talking),
      entry("backend-engineer", backend, photos.laptops),
      entry("mobile-app", mobile, photos.group),
      entry("product-design", design, photos.trainer),
      entry("data-analysis", data, photos.graduatesSeated),
    ],
  },
  {
    title: "Cybersecurity",
    note: "Take these after Cybersecurity Foundations",
    courses: [entry("soc-analyst-1", soc, photos.seminar), entry("ethical-hacking", hacking, photos.atWork)],
  },
];

export const allCourses = courseGroups.flatMap((g) => g.courses);
