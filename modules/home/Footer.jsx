import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { PORTAL_URL, companyLinks, contact, legalLinks, pillars, socials } from "./site";

const icons = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  X: FaXTwitter,
  LinkedIn: FaLinkedinIn,
  YouTube: FaYoutube,
};
const link =
  "transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Footer() {
  const groups = [
    ...pillars,
    {
      id: "company",
      name: "Company",
      links: [...companyLinks, { label: "Student login", href: `${PORTAL_URL}/login` }],
    },
  ];

  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/images/digitanotion_logo_1.png"
              alt="Digitanotion"
              width={500}
              height={200}
              sizes="220px"
              className="-my-5 -ml-1 h-auto w-52"
            />
            <p className="mt-4 text-lg text-white">Building digital and people infrastructure.</p>
            <address className="mt-6 not-italic leading-relaxed">
              {contact.street},
              <br />
              {contact.landmark}, {contact.city}, {contact.state}
            </address>
            <p className="mt-3">{contact.hours}</p>
            <p className="mt-5 flex flex-col items-start gap-2 font-medium text-white">
              <a href={contact.phoneHref} className={link}>
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5"
          >
            {groups.map((g) => (
              <div key={g.id}>
                <h2 className="font-semibold text-white">{g.name}</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        {...(l.href.startsWith("http") && { rel: "noopener" })}
                        className={link}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <nav aria-label="Policies" className="mt-14 border-t border-white/15 pt-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">© {new Date().getFullYear()} Digitanotion Limited</p>
          <ul className="flex gap-6 text-lg">
            {socials.map(({ name, href }) => {
              const Icon = icons[name];
              return (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener" aria-label={name} className={`block ${link}`}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
