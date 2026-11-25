"use client";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { clientProducts, edgrid } from "./products-data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

/** Edgrid preview that tilts gently toward the pointer. */
function TiltPreview() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 18,
  });

  function onMove(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      className="relative [perspective:1200px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY }}
        className="relative aspect-[17/16] w-full max-w-md mx-auto"
      >
        <Image
          src={edgrid.preview}
          alt="An Edgrid school website shown on a laptop and a phone"
          fill
          sizes="(max-width: 1024px) 90vw, 440px"
          className="object-contain [mask-image:radial-gradient(ellipse_72%_70%_at_50%_50%,#000_62%,transparent_100%)]"
        />
      </motion.div>
    </div>
  );
}

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="relative w-full bg-background pb-24 px-4 lg:px-16"
      aria-labelledby="products-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.header
          className="max-w-2xl mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <p className="text-sm font-semibold text-primary mb-3 tracking-widest uppercase">
            Our Products
          </p>
          <h2
            id="products-heading"
            className="text-4xl md:text-5xl font-bold leading-tight text-balance mb-4 text-foreground"
          >
            Software we&apos;ve built and shipped
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Our own platform for African schools, plus apps we&apos;ve built for
            clients that people use every day in Nigeria, Japan and beyond.
          </p>
        </motion.header>

        {/* Featured: Edgrid, our own product */}
        <motion.article
          className="group relative overflow-hidden rounded-3xl bg-[#0f3324] text-white"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          itemScope
          itemType="https://schema.org/SoftwareApplication"
        >
          {/* soft glow + grid backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#c8f169]/15 blur-3xl transition-opacity duration-700 group-hover:opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]"
          />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center p-8 md:p-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Image
                  src={edgrid.logo}
                  alt="Edgrid logo"
                  width={48}
                  height={48}
                  className="rounded-xl"
                  itemProp="image"
                />
                <span className="text-xs font-semibold uppercase tracking-widest rounded-full bg-[#c8f169] text-[#0f3324] px-3 py-1">
                  Our own product
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold mb-2" itemProp="name">
                {edgrid.name}
              </h3>
              <p className="text-[#c8f169] font-medium mb-4">{edgrid.tagline}</p>
              <p
                className="text-white/75 leading-relaxed max-w-lg mb-6"
                itemProp="description"
              >
                {edgrid.summary}
              </p>

              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-8">
                {edgrid.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/90">
                    <FiCheck className="shrink-0 text-[#c8f169]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <meta itemProp="applicationCategory" content="EducationalApplication" />
              <meta itemProp="operatingSystem" content="Web" />

              <a
                href={edgrid.url}
                target="_blank"
                rel="noopener"
                itemProp="url"
                className="inline-flex items-center gap-2 rounded-full bg-[#c8f169] px-6 py-3 font-semibold text-[#0f3324] transition-all hover:gap-3 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f169]"
              >
                Visit edgrid.net
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <TiltPreview />
          </div>
        </motion.article>

        {/* Built for clients */}
        <h3 className="mt-16 mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Built for our clients
        </h3>

        <ul className="grid gap-6 md:grid-cols-3">
          {clientProducts.map((p, i) => (
            <motion.li
              key={p.name}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                aria-label={`${p.name}, ${p.kind}: ${p.linkLabel}`}
                className={`group flex h-full flex-col rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${p.accent} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                itemScope
                itemType="https://schema.org/SoftwareApplication"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Image
                      src={p.logo}
                      alt={`${p.name} logo`}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-foreground" itemProp="name">
                      {p.name}
                    </span>
                    <span className="block text-sm text-muted-foreground">{p.kind}</span>
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="ml-auto text-xl text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </div>

                <p className="flex-1 text-sm leading-relaxed text-muted-foreground" itemProp="description">
                  {p.summary}
                </p>

                <p className="mt-5 text-xs font-semibold text-emerald-600">{p.meta}</p>
                <meta itemProp="applicationCategory" content={p.category} />
                <meta itemProp="operatingSystem" content={p.os} />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
