"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { outline, primary, wrap } from "@/modules/site/ui";

// The Digitanotion mark, drawn from the logo's own proportions (422 x 512):
// our digital work on the screen, our people around it. `depth` is how far a
// dot drifts with the pointer.
const W = 422;
const H = 512;
const SCREEN = { x: 141, y: 252 };
const dots = [
  { x: 178, y: 63, r: 63, src: "face-1", depth: 10 },
  { x: 74, y: 77, r: 24.5, color: "bg-flame", depth: 22 },
  { x: 276, y: 112, r: 24, color: "bg-primary", depth: 26 },
  { x: 336, y: 170, r: 39.5, color: "bg-[#f15009]", depth: 16 },
  { x: 366, y: 271, r: 54, src: "face-3", depth: 12 },
  { x: 351, y: 410, r: 67.5, src: "face-4", depth: 9 },
  { x: 154, y: 460, r: 52, src: "face-2", depth: 12 },
  { x: 250, y: 468, r: 30, color: "bg-flame", depth: 20 },
];
const pct = (n, of) => `${((n / of) * 100).toFixed(3)}%`;

const scenes = ["build", "protect", "train"];

function Mark({ scene }) {
  const layer = (name) =>
    `absolute inset-0 transition-opacity duration-500 ${scene === name ? "opacity-100" : "opacity-0"}`;

  return (
    <div className="hero-mark relative mx-auto aspect-[422/512] w-full max-w-[20rem] sm:max-w-sm lg:w-[min(38vw,calc((100svh-20rem)*0.824))] lg:min-w-[22rem] lg:max-w-[42rem]">
      {dots.map((d, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`hero-dot absolute overflow-hidden rounded-full ${d.color || "bg-mist"}`}
          style={{
            left: pct(d.x - d.r, W),
            top: pct(d.y - d.r, H),
            width: pct(d.r * 2, W),
            aspectRatio: 1,
            "--i": i,
            "--depth": d.depth,
            // Where the screen is from here, so each dot can slide out from behind it.
            "--fx": `${(((SCREEN.x - d.x) / W) * 100).toFixed(2)}cqw`,
            "--fy": `${(((SCREEN.y - d.y) / W) * 100).toFixed(2)}cqw`,
          }}
        >
          {d.src && (
            <Image src={`/images/home/${d.src}.webp`} alt="" fill sizes="(min-width: 1024px) 200px, 120px" className="object-cover" />
          )}
        </div>
      ))}

      <div
        className="hero-screen absolute z-10 overflow-hidden rounded-xl border-[10px] border-primary bg-primary lg:rounded-2xl lg:border-[16px]"
        style={{ left: 0, top: pct(146, H), width: pct(282, W), height: pct(212, H) }}
      >
        <div className="relative h-full overflow-hidden rounded-[3px]">
          <Image
            src="/images/home/team.webp"
            alt="The Digitanotion team wearing branded shirts"
            fill
            priority
            sizes="(min-width: 1024px) 440px, 260px"
            className="object-cover object-top"
          />
          {/* Nursiscope, a website we built for a client */}
          <div aria-hidden="true" className={layer("build")}>
            <Image src="/images/home/build.webp" alt="" fill sizes="(min-width: 1024px) 440px, 260px" className="object-cover" />
          </div>
          <div aria-hidden="true" className={layer("protect")}>
            <Image src="/images/academy/life/gallery-5.webp" alt="" fill sizes="(min-width: 1024px) 440px, 260px" className="object-cover" />
          </div>
          <div aria-hidden="true" className={layer("train")}>
            <Image src="/images/academy/life/gallery-2.webp" alt="" fill sizes="(min-width: 1024px) 440px, 260px" className="object-cover" />
          </div>
        </div>
      </div>

      {/* The monitor's stand */}
      <div
        aria-hidden="true"
        className="hero-screen absolute z-10 rounded-full bg-primary"
        style={{ left: 0, top: pct(369, H), width: pct(282, W), height: pct(12, H) }}
      />
    </div>
  );
}

export default function Hero() {
  const section = useRef(null);
  const timers = useRef([]);
  const [scene, setScene] = useState(null);

  // Tell the story once (under five seconds), then rest on the team.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timers.current = [...scenes, null].map((s, i) => setTimeout(() => setScene(s), 1500 + i * 1500));
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const choose = (s) => {
    timers.current.forEach(clearTimeout);
    setScene(s);
  };

  const drift = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = section.current.getBoundingClientRect();
    section.current.style.setProperty("--px", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    section.current.style.setProperty("--py", ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  const phrase = (s, text, restRed) => (
    <span
      onMouseEnter={() => choose(s)}
      className={`transition-colors duration-500 ${scene === s || (!scene && restRed) ? "text-primary" : ""}`}
    >
      {text}
    </span>
  );

  return (
    <section
      ref={section}
      aria-labelledby="hero-heading"
      onPointerMove={drift}
      onMouseLeave={() => choose(null)}
      className="relative overflow-hidden bg-white"
    >
      <div className={`${wrap} relative grid items-center gap-14 py-20 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-8 lg:py-32`}>
        <div className="relative z-10 lg:col-span-7">
          <h1
            id="hero-heading"
            className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl xl:text-[min(4.5rem,9.2svh)]"
          >
            We {phrase("build", "build software")}, {phrase("protect", "secure businesses")} and{" "}
            {phrase("train", <>train <span className={scene ? "" : "text-primary"}>tech talent.</span></>)}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl">
            Digitanotion is a Cybersecurity and Tech-innovation Center. Businesses come to us for
            apps, websites and protection from cyber attacks. People come to us to learn the skills
            behind them.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/start-a-project" className={primary}>
              Start a project
            </Link>
            <Link href="/academy" className={outline}>
              Explore courses
            </Link>
          </div>
        </div>
        <div className="relative lg:col-span-5">
          {/* One more dot, big enough to stand on */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 hidden aspect-square w-[62rem] -translate-x-[38%] -translate-y-1/2 rounded-full bg-mist lg:block"
          />
          <Mark scene={scene} />
        </div>
      </div>
    </section>
  );
}
