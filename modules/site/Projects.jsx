import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { clientProducts, edgrid } from "@/modules/home/products-data";
import { focus } from "./ui";

const items = [
  { name: edgrid.name, kind: "Our own product", summary: edgrid.headline, logo: edgrid.logo, url: edgrid.url },
  ...clientProducts.map((p) => ({ ...p, kind: `${p.kind}, for a client` })),
];

/** Software we have built that visitors can open and try. */
export default function Projects() {
  return (
    <ul className="reveal border-t-2 border-ink">
      {items.map((p) => (
        <li key={p.name} className="border-b border-ink/10">
          <a href={p.url} target="_blank" rel="noopener" className={`group flex items-start gap-5 py-6 md:gap-8 ${focus}`}>
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white">
              {p.logo ? (
                <Image src={p.logo} alt="" fill sizes="56px" className="object-contain" />
              ) : (
                <span aria-hidden="true" className="grid h-full place-items-center text-xl font-semibold text-ink">{p.name[0]}</span>
              )}
            </span>
            <span className="grid flex-1 gap-x-8 gap-y-1 md:grid-cols-[16rem_1fr]">
              <span>
                <span className="block text-xl font-semibold text-ink transition-colors group-hover:text-primary">{p.name}</span>
                <span className="block text-ink/65">{p.kind}</span>
              </span>
              <span className="max-w-prose leading-relaxed text-ink/75">{p.summary}</span>
            </span>
            <FiArrowUpRight aria-hidden="true" className="mt-1.5 shrink-0 text-xl text-ink/40 group-hover:text-primary" />
          </a>
        </li>
      ))}
    </ul>
  );
}
