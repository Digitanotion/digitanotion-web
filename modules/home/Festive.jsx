"use client";

import { useState } from "react";
import { FiX } from "react-icons/fi";
import { focus, wrap } from "@/modules/site/ui";

const greetings = [
  { title: "Merry Christmas to all our clients.", text: "Thank you for trusting us this far." },
  { title: "Happy and prosperous New Year.", text: "May it be good to you, your family and your business." },
];

// Outer petals, inner petals.
const colours = [
  ["#e11802", "#ff4a33"],
  ["#ff8400", "#ffab4d"],
  ["#ffd9cc", "#fff1ea"],
  ["#b81200", "#e11802"],
];
const petal = "M0 0C-11-12-10-31 0-46 10-31 11-12 0 0Z";

function Poinsettia({ colour, className = "" }) {
  const [outer, inner] = colours[colour % colours.length];
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className={className}>
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <path key={r} d={petal} fill={outer} transform={`rotate(${r})`} />
      ))}
      {[30, 90, 150, 210, 270, 330].map((r) => (
        <path key={r} d={petal} fill={inner} transform={`rotate(${r}) scale(.68)`} />
      ))}
      {[[0, 0], [5, 3], [-5, 3], [0, -6]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3.4" fill="#ffc83d" />
      ))}
    </svg>
  );
}

// Spread evenly by arithmetic rather than at random, so the server and the
// browser draw the same flowers.
const flowers = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 61.8) % 100,
  size: 22 + ((i * 17) % 34),
  delay: ((i * 37) % 50) / 10,
  fall: 7 + ((i * 13) % 40) / 10,
  sway: 14 + ((i * 11) % 30),
  turn: (i % 2 ? 1 : -1) * (120 + ((i * 47) % 200)),
}));

/** Christmas and New Year greetings, with flowers falling as people arrive. */
export default function Festive() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <>
      <div aria-hidden="true" className="festive-flowers pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {flowers.map((f, i) => (
          <span
            key={i}
            className={`festive-fall absolute top-0 ${i % 2 ? "hidden md:block" : "block"}`}
            style={{
              left: `${f.left}%`,
              width: f.size,
              "--delay": `${f.delay}s`,
              "--fall": `${f.fall}s`,
              "--sway": `${f.sway}px`,
              "--turn": `${f.turn}deg`,
            }}
          >
            <Poinsettia colour={i >> 1} className="festive-sway block w-full" />
          </span>
        ))}
      </div>

      <section aria-label="Season's greetings" className="relative overflow-hidden bg-primary text-white">
        <Poinsettia colour={2} className="absolute -left-8 -top-7 w-24 md:-left-6 md:-top-10 md:w-40" />
        <Poinsettia colour={1} className="absolute -bottom-9 left-9 hidden w-20 md:block md:left-24" />
        <Poinsettia colour={2} className="absolute -bottom-9 -right-8 w-24 md:-bottom-12 md:-right-6 md:w-40" />
        <Poinsettia colour={1} className="absolute -top-8 right-28 hidden w-20 md:block" />
        <div className={`${wrap} festive-greetings grid py-7 text-center md:py-8`}>
          {greetings.map((g) => (
            <p key={g.title} className="festive-greeting px-9 md:px-32">
              <span className="block text-2xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">
                {g.title}
              </span>
              <span className="mt-2 block text-balance md:text-lg">{g.text}</span>
            </p>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close the greeting"
          className={`absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full text-xl transition-colors hover:bg-white hover:text-primary ${focus}`}
        >
          <FiX aria-hidden="true" />
        </button>
      </section>
    </>
  );
}
