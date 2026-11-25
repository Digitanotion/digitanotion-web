"use client";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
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
            Edgrid, our own platform that brings African schools online, plus apps we&apos;ve built for
            clients that people use every day in Nigeria, Japan and beyond.
          </p>
        </motion.header>

        {/* Edgrid, our own product: a slim call to action */}
        <motion.aside
          className="relative overflow-hidden rounded-2xl bg-[#0f3324] text-white"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          itemScope
          itemType="https://schema.org/SoftwareApplication"
          aria-label="Edgrid, Digitanotion's own product"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#c8f169]/20 blur-3xl"
          />
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 p-5 md:px-8">
            <Image
              src={edgrid.logo}
              alt="Edgrid logo"
              width={44}
              height={44}
              className="rounded-xl shrink-0"
              itemProp="image"
            />
            <p className="flex-1 leading-snug">
              <span className="font-bold" itemProp="name">{edgrid.name}</span>
              <span className="mx-2 text-[10px] font-semibold uppercase tracking-widest rounded-full bg-[#c8f169] text-[#0f3324] px-2 py-0.5 align-middle">
                Our product
              </span>
              <br className="hidden sm:block" />
              <span className="text-white/80" itemProp="description">
                {edgrid.headline} {edgrid.summary}
              </span>
            </p>
            <meta itemProp="applicationCategory" content="EducationalApplication" />
            <meta itemProp="operatingSystem" content="Web, Android, iOS" />
            <link itemProp="url" href={edgrid.url} />
            <a
              href={edgrid.startUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#c8f169] px-5 py-2.5 text-sm font-semibold text-[#0f3324] transition-all hover:gap-3 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f169]"
            >
              Get your free school website
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </motion.aside>

        {/* Built for clients */}
        <h3 className="mt-12 mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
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
