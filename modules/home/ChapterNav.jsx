"use client";
import { useEffect, useState } from "react";
import { pillars } from "./site";

/** Sticky links between the homepage chapters; marks the one being read. */
export default function ChapterNav() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((id) => (id === entry.target.id ? null : id));
        }
      },
      // A thin line just above the middle of the screen: one chapter at a time.
      { rootMargin: "-40% 0px -59% 0px" }
    );
    for (const { id } of pillars) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="What we do"
      className="z-30 border-y border-black/10 bg-white md:sticky md:top-18"
    >
      <ul className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 lg:px-10">
        {pillars.map(({ id, name, line }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className="group relative block py-4 pr-4 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span
                className={`block font-semibold transition-colors group-hover:text-primary ${
                  active === id ? "text-primary" : "text-ink"
                }`}
              >
                {name}
              </span>
              <span className="block text-sm text-ink/65">{line}</span>
              <span
                aria-hidden="true"
                className={`absolute -bottom-px left-0 h-0.5 w-full origin-left bg-primary transition-transform duration-300 ${
                  active === id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
