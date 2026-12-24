"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiPause, FiPlay } from "react-icons/fi";
import { photos } from "@/modules/site/photos";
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

// What plays on the computer. `scene` is the part of the headline it lights up.
const slides = [
  { src: "/images/home/team.webp", alt: "The Digitanotion team wearing branded shirts", position: "object-top" },
  { src: "/images/home/build.webp", alt: "Nursiscope, a website Digitanotion built for a client", scene: "build" },
  { ...photos.atWork, scene: "build" },
  { ...photos.staffTraining, scene: "protect" },
  { ...photos.assembly, scene: "protect" },
  { ...photos.instructor, scene: "protect" },
  { ...photos.class, scene: "train" },
  { ...photos.trainer, scene: "train" },
  { ...photos.graduates, scene: "train" },
  { ...photos.talents, scene: "train" },
];
const SLIDE_MS = 2800;

function Mark({ slide, last, ready, playing, onToggle, onLoaded }) {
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
          {slides.map(
            (p, i) =>
              (i === 0 || ready) && (
                <Image
                  key={p.src}
                  src={p.src}
                  alt={p.alt}
                  aria-hidden={i !== slide}
                  fill
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  onLoad={() => onLoaded(i)}
                  sizes="(min-width: 1024px) 440px, 260px"
                  className={`object-cover ${p.position || ""} ${
                    // The new photo fades in on top of the last one.
                    i === slide
                      ? "z-[2] transition-opacity duration-1000 ease-out motion-reduce:transition-none"
                      : i === last
                        ? "z-[1]"
                        : "opacity-0"
                  }`}
                />
              )
          )}
          <button
            type="button"
            onClick={onToggle}
            aria-label={playing ? "Pause the photos" : "Play the photos"}
            className="group absolute inset-0 z-[3] cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <span
              aria-hidden="true"
              className={`absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-white transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${
                playing ? "opacity-0" : "opacity-100"
              }`}
            >
              {playing ? <FiPause /> : <FiPlay />}
            </span>
          </button>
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
  const loaded = useRef(new Set([0]));
  const [{ slide, last }, setShown] = useState({ slide: 0, last: 0 });
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const { scene } = slides[slide];
  const setSlide = (next) => setShown((s) => ({ slide: next, last: s.slide }));

  // The first photo loads with the page; the rest wait until it has settled.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const timer = setTimeout(() => setReady(true), 1200);
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    observer.observe(section.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || held || !visible) return;
    // On a slow connection, stay on this photo until the next one has arrived.
    const next = (slide + 1) % slides.length;
    const timer = setInterval(() => loaded.current.has(next) && setSlide(next), SLIDE_MS);
    return () => clearInterval(timer);
  }, [slide, playing, held, visible]);

  // Pointing at part of the headline shows a photo of that work.
  const show = (s) => {
    setHeld(true);
    const first = slides.findIndex((p, i) => p.scene === s && loaded.current.has(i));
    if (scene !== s && first > 0) setSlide(first);
  };

  const drift = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = section.current.getBoundingClientRect();
    section.current.style.setProperty("--px", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    section.current.style.setProperty("--py", ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  const phrase = (s, text, restRed) => (
    <span
      onMouseEnter={() => show(s)}
      onMouseLeave={() => setHeld(false)}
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
          <Mark
            slide={slide}
            last={last}
            ready={ready}
            playing={playing}
            onToggle={() => setPlaying((v) => !v)}
            onLoaded={(i) => loaded.current.add(i)}
          />
        </div>
      </div>
    </section>
  );
}
