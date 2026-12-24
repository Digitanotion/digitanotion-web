"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { PORTAL_URL, companyLinks, contact, pillars } from "./site";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const external = (href) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};

/** One menu for every screen size: a wide sheet on desktop, full height on phones. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimer = useRef(null);
  const hoveredAt = useRef(0);

  const close = useCallback(() => setOpen(false), []);

  useEffect(close, [pathname, close]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      close();
      triggerRef.current?.focus();
    };
    const onOutside = (e) => {
      if (!headerRef.current?.contains(e.target)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    // On phones the menu covers the page, so the page behind must not scroll.
    const phone = window.matchMedia("(max-width: 767px)").matches;
    if (phone) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  // Hovering opens the menu on wide screens only. On phone widths it is tap to
  // open and tap to close, whatever the browser calls the pointer.
  const hovers = (e) =>
    e.pointerType === "mouse" && window.matchMedia("(min-width: 768px)").matches;

  const onEnter = (e) => {
    if (!hovers(e)) return;
    clearTimeout(closeTimer.current);
    if (!open) hoveredAt.current = Date.now();
    setOpen(true);
  };
  const onLeave = (e) => {
    if (!hovers(e)) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(close, 220);
  };
  const onTrigger = () => {
    clearTimeout(closeTimer.current);
    // People often click as they arrive. That click must not shut the menu
    // their hover has only just opened.
    if (open && Date.now() - hoveredAt.current < 600) return;
    setOpen(!open);
  };

  // Leaving the menu with the Tab key closes it.
  const onBlur = (e) => {
    if (e.relatedTarget && !headerRef.current?.contains(e.relatedTarget)) close();
  };

  return (
    <>
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-ink/30 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <header
        ref={headerRef}
        onBlur={onBlur}
        className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-white text-ink"
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-8 px-5 lg:gap-10 lg:px-10">
          <Link href="/" aria-label="Digitanotion home" className={`shrink-0 ${focus}`}>
            <Image
              src="/images/digitanotion-wordmark-red.webp"
              alt="Digitanotion"
              width={720}
              height={127}
              priority
              sizes="180px"
              className="h-auto w-36 md:w-44"
            />
          </Link>

          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-controls="explore-menu"
            onClick={onTrigger}
            onPointerEnter={onEnter}
            onPointerLeave={onLeave}
            className={`ml-auto flex h-full cursor-pointer items-center gap-1.5 font-semibold transition-colors hover:text-primary md:ml-0 ${focus} ${
              open ? "text-primary" : ""
            }`}
          >
            {open ? <span className="md:hidden">Close</span> : <span className="md:hidden">Explore</span>}
            <span className="hidden md:inline">Explore</span>
            <FiChevronDown
              aria-hidden="true"
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>

          <div className="ml-auto hidden items-center gap-7 md:flex">
            <a
              href={`${PORTAL_URL}/login`}
              className={`font-medium transition-colors hover:text-primary ${focus}`}
            >
              Student login
            </a>
            <Link
              href="/start-a-project"
              className={`rounded-full bg-primary px-5 py-2.5 font-semibold text-white transition-colors hover:bg-ink ${focus}`}
            >
              Start a project
            </Link>
          </div>
        </div>

        <div
          id="explore-menu"
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          className={`absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-white transition-[opacity,translate,visibility] duration-300 ease-out md:h-auto md:max-h-[calc(100dvh-4.5rem)] md:rounded-b-3xl md:shadow-2xl md:shadow-ink/10 motion-reduce:transition-none ${
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
          }`}
        >
          <nav aria-label="Explore" className="mx-auto max-w-7xl px-5 pb-8 pt-8 md:pt-12 lg:px-10">
            <div className="grid gap-9 md:grid-cols-4 md:gap-8">
              {pillars.map((group) => (
                <div key={group.id}>
                  <Link
                    href={`/#${group.id}`}
                    onClick={close}
                    className={`block text-2xl font-semibold tracking-tight transition-colors hover:text-primary lg:text-3xl ${focus}`}
                  >
                    {group.name}
                  </Link>
                  <ul className="mt-3 md:mt-6">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          {...external(link.href)}
                          onClick={close}
                          className={`group block py-2.5 ${focus}`}
                        >
                          <span className="inline-flex items-center gap-1.5 font-medium transition-colors group-hover:text-primary">
                            {link.label}
                            {link.href.startsWith("http") && (
                              <FiArrowUpRight aria-hidden="true" className="text-ink/45" />
                            )}
                          </span>
                          <span className="block text-sm text-ink/60">{link.note}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-6 border-t border-ink/10 pt-6 md:mt-10 lg:flex-row lg:items-center lg:justify-between">
              <ul className="grid grid-cols-2 gap-x-7 gap-y-3 md:flex md:flex-wrap">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className={`text-ink/75 transition-colors hover:text-primary ${focus}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={contact.phoneHref}
                className={`font-semibold transition-colors hover:text-primary ${focus}`}
              >
                {contact.phone}
              </a>
            </div>

            <div className="mt-8 grid gap-3 md:hidden">
              <Link
                href="/start-a-project"
                onClick={close}
                className={`rounded-full bg-primary px-5 py-3.5 text-center font-semibold text-white ${focus}`}
              >
                Start a project
              </Link>
              <a
                href={`${PORTAL_URL}/login`}
                className={`rounded-full border border-ink/20 px-5 py-3.5 text-center font-semibold ${focus}`}
              >
                Student login
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
