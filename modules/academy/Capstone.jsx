import { Photo, h2 } from "@/modules/site/ui";
import { photos } from "@/modules/site/photos";

const promises = [
  { title: "A fair verdict", text: "The examiners did not teach the student, so they judge the work and nothing else." },
  { title: "Honest correction", text: "They point out what needs fixing and explain how to make it better." },
  { title: "Real encouragement", text: "Effort is rewarded. No one is put down for what they are still learning." },
  { title: "Ready for work", text: "Students leave knowing how their work measures up and what to do next." },
];

/** How students earn a certificate. `inside` places it within another section. */
export default function Capstone({ inside }) {
  const Title = inside ? "h3" : "h2";
  const Item = inside ? "h4" : "h3";
  return (
    <div>
      <header className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
        <Title className={`${h2} text-ink lg:col-span-7`}>
          Outside experts examine every student before we certify them.
        </Title>
        <p className="max-w-prose text-lg leading-relaxed text-ink/75 lg:col-span-5">
          Each student presents a capstone project to examiners we invite from the industry. They are
          experienced, respected people in their fields, because we want graduates who can compete
          anywhere.
        </p>
      </header>
      <div className="reveal mt-12 grid gap-5 md:grid-cols-12 lg:mt-14">
        <Photo
          photo={photos.panel}
          sizes="(min-width: 768px) 42vw, 100vw"
          className="aspect-[4/5] md:col-span-5 md:aspect-auto"
        />
        <Photo
          photo={photos.graduates}
          sizes="(min-width: 768px) 58vw, 100vw"
          className="aspect-[18/13] md:col-span-7"
        />
      </div>
      <ul className="reveal mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <li key={p.title} className="border-t-2 border-ink pt-5">
            <Item className="text-lg font-semibold text-ink">{p.title}</Item>
            <p className="mt-2 leading-relaxed text-ink/70">{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
