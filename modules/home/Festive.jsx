"use client";

import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { focus, wrap } from "@/modules/site/ui";

const greetings = [
  { title: "Merry Christmas to all our clients.", text: "Thank you for trusting us this far." },
  { title: "Happy and prosperous New Year.", text: "May it be good to you, your family and your business." },
];

const colours = ["#e11802", "#ff8400", "#ffc83d", "#12a150", "#1e88e5", "#ec4899", "#8b5cf6", "#14b8a6"];
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const between = (a, b) => a + Math.random() * (b - a);

/** One piece of the splash: a curly ribbon, a paper square or a paper dot. */
function piece(x, y, angle, speed) {
  const kind = Math.random();
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    type: kind < 0.34 ? "ribbon" : kind < 0.82 ? "paper" : "dot",
    colour: pick(colours),
    size: between(7, 13),
    length: between(45, 95),
    turn: between(0, 6.3),
    spin: between(-3, 3),
    phase: between(0, 6.3),
    flutter: between(5, 10),
    fall: between(170, 310),
  };
}

function draw(ctx, p, t) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.turn);
  ctx.fillStyle = ctx.strokeStyle = p.colour;
  if (p.type === "ribbon") {
    ctx.lineWidth = p.size * 0.5;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const along = i / 24;
      const x = Math.sin(along * 13 + p.phase + t * p.flutter * 0.6) * p.size * 0.9;
      ctx.lineTo(x, (along - 0.5) * p.length);
    }
    ctx.stroke();
  } else if (p.type === "paper") {
    // Squashing the height makes the paper look like it is tumbling.
    ctx.scale(1, Math.cos(p.phase + t * p.flutter));
    ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.4, 0, 6.3);
    ctx.fill();
  }
  ctx.restore();
}

/** Ribbons and confetti burst from both sides, then flutter down once. */
function Splash() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h;
    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    fit();
    window.addEventListener("resize", fit);

    const each = w < 768 ? 32 : 60;
    const burst = () => {
      const power = Math.min(Math.max(h * 1.9, w * 1.6, 1100), 2600);
      const reach = w < 768 ? 0.3 : 1.05;
      for (let i = 0; i < each; i++) {
        const lean = between(0.05, reach);
        pieces.push(piece(-10, h * 0.85, -Math.PI / 2 + lean, power * between(0.45, 1)));
        pieces.push(piece(w + 10, h * 0.85, -Math.PI / 2 - lean, power * between(0.45, 1)));
      }
    };
    const shower = () => {
      for (let i = 0; i < each; i++) pieces.push(piece(between(0, w), between(-h * 0.6, -20), Math.PI / 2, 60));
    };

    let pieces = [];
    const plan = [[0.3, burst], [1.3, burst], [2.2, shower], [3, burst], [4, shower]];
    let t = 0;
    let start, before;
    let frame = requestAnimationFrame(function tick(now) {
      start ??= now;
      const dt = Math.min((now - (before ?? now)) / 1000, 0.1);
      before = now;
      t += dt;
      while (plan.length && t >= plan[0][0]) plan.shift()[1]();

      ctx.clearRect(0, 0, w, h);
      const drag = Math.exp(-2.1 * dt);
      for (const p of pieces) {
        p.vx *= drag;
        p.vy = p.fall + (p.vy - p.fall) * drag;
        p.x += (p.vx + Math.sin(t * 2 + p.phase) * 28) * dt;
        p.y += p.vy * dt;
        p.turn += p.spin * dt;
        draw(ctx, p, t);
      }
      pieces = pieces.filter((p) => p.y < h + 100);
      // However slow the device, everything has faded away after 12 seconds.
      const left = (12000 - (now - start)) / 1000;
      canvas.style.opacity = Math.min(Math.max(left, 0), 1);
      if (left <= 0) return ctx.clearRect(0, 0, w, h);
      if (pieces.length || plan.length) frame = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}

const lights = [
  [80, 62], [66, 84], [95, 86], [56, 112], [80, 108], [106, 113],
  [44, 146], [68, 140], [94, 142], [118, 147], [60, 168], [86, 166], [108, 170],
];

function Tree({ className = "" }) {
  return (
    <svg viewBox="0 0 160 226" aria-hidden="true" className={className}>
      <rect x="71" y="178" width="18" height="26" fill="#7a4419" />
      <path d="M80 92 142 184Q80 200 18 184Z" fill="#0b6b36" />
      <path d="M80 56 126 136Q80 150 34 136Z" fill="#0e8142" />
      <path d="M80 24 112 94Q80 106 48 94Z" fill="#12994f" />
      {/* Snow along each layer */}
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
        <path d="M48 94Q80 106 112 94" />
        <path d="M34 136Q80 150 126 136" />
        <path d="M18 184Q80 200 142 184" />
      </g>
      {/* Ribbon wound around the tree */}
      <g fill="none" stroke="#ffc83d" strokeWidth="4" strokeLinecap="round">
        <path d="M66 58Q84 74 101 70" />
        <path d="M51 108Q82 132 117 120" />
        <path d="M38 156Q82 184 134 172" />
      </g>
      {lights.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill={["#ff4a33", "#ffd54a", "#4db5ff", "#ff7ac0", "#ff9c33"][i % 5]}
          className="festive-light"
          style={{ animationDelay: `${(i % 4) * -0.45}s` }}
        />
      ))}
      <path
        d="m80 2 6.5 14.6 15.9 1.7-11.9 10.7 3.4 15.7L80 36.6l-13.900 8.100 3.400-15.700-11.900-10.700 15.900-1.700Z"
        fill="#ffc83d"
      />
      {/* Presents */}
      <rect x="28" y="198" width="34" height="26" rx="2" fill="#1e88e5" />
      <path d="M45 198v26M28 208h34" stroke="#fff" strokeWidth="4" />
      <rect x="97" y="194" width="36" height="30" rx="2" fill="#ffc83d" />
      <path d="M115 194v30M97 206h36" stroke="#b81200" strokeWidth="4" />
      <rect x="64" y="204" width="30" height="20" rx="2" fill="#ec4899" />
      <path d="M79 204v20M64 212h30" stroke="#fff" strokeWidth="3.5" />
    </svg>
  );
}

/** Christmas and New Year greetings, with a splash of ribbons as people arrive. */
export default function Festive() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <>
      <Splash />
      <section aria-label="Season's greetings" className="relative bg-primary text-white">
        <div className={`${wrap} flex flex-col items-center gap-4 py-6 md:flex-row md:justify-between md:gap-8`}>
          <Tree className="h-36 shrink-0 md:h-52" />
          <div className="festive-greetings grid text-center">
            {greetings.map((g) => (
              <p key={g.title} className="festive-greeting">
                <span className="block text-2xl font-semibold leading-tight tracking-tight text-balance md:text-4xl lg:text-5xl">
                  {g.title}
                </span>
                <span className="mt-2 block text-balance md:mt-4 md:text-lg">{g.text}</span>
              </p>
            ))}
          </div>
          <Tree className="hidden h-52 shrink-0 md:block" />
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
