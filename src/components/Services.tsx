import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="my-20 scroll-mt-24">
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        How I Can Help Your Business
      </h2>
      <p className="mt-4 max-w-2xl leading-7 text-slate-300">
        From establishing your online presence to improving complex software
        applications, I provide practical digital solutions tailored to your
        requirements.
      </p>
      <ul className="my-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {categories.map(({ id, name, rate }) => (
          <li key={id}>
            <Link
              href={"/services#" + id}
              className="group flex flex-wrap items-center justify-between gap-2 border-t border-slate-700 pt-4 hover:border-emerald-300"
            >
              <span className="font-semibold group-hover:text-emerald-300">
                {name}
              </span>
              <span className="text-sm text-emerald-300">{rate}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/services"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
      >
        Explore all services <ArrowRight aria-hidden size={16} />
      </Link>
    </section>
  );
}
