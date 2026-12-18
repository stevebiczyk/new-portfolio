import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Check, Plus } from "lucide-react";
import {
  audits,
  catalogue,
  categories,
  custom,
  maintenance,
  packages,
  questions,
  stages,
} from "@/data/services";
import { Bio } from "@/data/contents";

const title = "Freelance Web Developer Sheffield | Istvan Biczyk";
const description =
  "Freelance web developer in Sheffield offering professional websites from " +
  packages[0].price +
  ", custom web applications, technical audits and ongoing website maintenance.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/services",
    images: [{ url: "/HeroImage.jpg", alt: Bio.name }],
  },
};
const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web Development & Software Engineering Services",
  url: "https://www.istvanbiczyk.com/services",
  provider: { "@type": "Person", name: Bio.name },
  areaServed: "United Kingdom",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Development and technical services",
    itemListElement: catalogue.map(({ name, description }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description },
    })),
  },
};

const panel = "rounded-2xl border border-slate-800 bg-slate-900/60 p-6";
const block = "mt-20 scroll-mt-24";
const copy = "leading-7 text-slate-300";
function Heading({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="mb-3 text-sm font-medium text-emerald-300">{label}</p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        {children}
      </h2>
    </>
  );
}
function Action({
  id,
  children = "Request a free quote",
  primary = false,
}: {
  id?: string;
  children?: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={id ? "/?service=" + id + "#contact" : "/#contact"}
      className={
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-3 text-center text-sm font-semibold " +
        (primary
          ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
          : "border border-slate-500 text-slate-100 hover:border-emerald-300 hover:text-emerald-300")
      }
    >
      {children}
      <ArrowUpRight size={16} className="shrink-0" aria-hidden />
    </a>
  );
}
function Features({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm leading-5 text-slate-200">
      {items.map((x) => (
        <li key={x} className="flex gap-2">
          <Check
            aria-hidden
            size={16}
            className="mt-0.5 shrink-0 text-emerald-300"
          />
          {x}
        </li>
      ))}
    </ul>
  );
}
function PackageCard({ item }: { item: (typeof packages)[number] }) {
  const featured = item.id === "business";
  return (
    <article
      className={
        "flex flex-col gap-5 rounded-2xl border p-5 " +
        (featured
          ? "border-emerald-400/70 bg-linear-to-b from-emerald-400/10 to-slate-900"
          : "border-slate-800 bg-slate-900/60")
      }
    >
      <h3 className="text-xl font-semibold">{item.name}</h3>
      <p className="text-4xl font-semibold tracking-tight">{item.price}</p>
      <p className="text-sm leading-6 text-slate-300">{item.description}</p>
      <div className="mb-auto border-t border-slate-700 pt-5">
        <Features items={item.features} />
      </div>
      <Action id={item.id} primary={featured}>
        {item.action}
      </Action>
    </article>
  );
}
function AuditCard({ item }: { item: (typeof audits)[number] }) {
  return (
    <article className={panel + " flex flex-col gap-3"}>
      <h3 className="text-xl font-semibold">{item.name}</h3>
      <p className="text-lg font-medium text-emerald-300">{item.price}</p>
      <p className={copy + " mb-auto"}>{item.description}</p>
      <a
        className="inline-flex min-h-11 items-center gap-2 self-start font-medium text-emerald-300 hover:underline"
        href={"/?service=" + item.id + "#contact"}
      >
        Enquire<span className="sr-only"> about {item.name}</span>
        <ArrowUpRight size={16} aria-hidden />
      </a>
    </article>
  );
}
function FeaturePanel({ item }: { item: typeof custom | typeof maintenance }) {
  return (
    <section
      id={item.id === "custom" ? "applications" : item.id}
      className={
        block + " " + panel + " grid items-center gap-8 md:grid-cols-2 sm:p-9"
      }
    >
      <div>
        <Heading label={item.id === "custom" ? item.name : "Ongoing support"}>
          {item.id === "custom" ? "More than just a website" : item.name}
        </Heading>
        <p className={copy + " mt-4"}>{item.description}</p>
        <p className="my-5 text-xl font-semibold text-emerald-300">
          {item.price}
        </p>
        <Action id={item.id}>{item.action}</Action>
      </div>
      <Features items={item.features} />
    </section>
  );
}
export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <header className="rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 via-slate-900 to-indigo-950/70 px-5 py-10 sm:p-12">
        <p className="mb-5 text-sm font-medium text-emerald-300">
          Sheffield · South Yorkshire · Remote across the UK
        </p>
        <h1 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Web Development &amp; Software Engineering Services
        </h1>
        <p className="mt-6 text-xl font-medium text-emerald-300 sm:text-2xl">
          Modern digital solutions. Built around your business.
        </p>
        <div className={copy + " mt-5 max-w-3xl space-y-3"}>
          <p>
            Whether you need a professional website to establish your online
            presence, want to improve an existing application, or require a
            custom technical solution, I offer reliable, tailored development
            services designed around your business objectives.
          </p>
          <p>
            I combine modern web technologies with a focus on performance,
            accessibility, security and long-term maintainability.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-4">
          <Action primary />
          <a
            href="#websites"
            className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold hover:text-emerald-300"
          >
            Explore services <ArrowDown aria-hidden size={16} />
          </a>
        </div>
      </header>
      <nav
        aria-label="Service categories"
        className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {categories.map((x) => (
          <a
            key={x.id}
            href={"#" + x.id}
            className="flex items-center justify-between gap-2 border-b border-slate-700 py-4 text-sm font-medium hover:text-emerald-300"
          >
            {x.name}
            <ArrowDown
              className="shrink-0 text-emerald-300"
              aria-hidden
              size={16}
            />
          </a>
        ))}
      </nav>
      <section id="websites" className={block}>
        <Heading label="Website development">Website packages</Heading>
        <p className={copy + " my-6 max-w-2xl"}>
          A fast, professionally designed website helps customers understand
          what you offer and contact you easily, whether they’re on a phone or
          at a desk.
        </p>
        <div className="grid gap-4 lg:grid-cols-3">
          {packages.map((item) => (
            <PackageCard item={item} key={item.id} />
          ))}
        </div>
      </section>
      <FeaturePanel item={maintenance} />
      <section id="audits" className={block}>
        <Heading label="Website & Software Auditing">
          Improve performance, reliability and maintainability
        </Heading>
        <p className={copy + " my-6 max-w-2xl"}>
          An existing website or application doesn’t always need a complete
          rebuild. Targeted technical improvements can enhance performance,
          usability, reliability and long-term maintainability.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {audits.map((item) => (
            <AuditCard item={item} key={item.id} />
          ))}
        </div>
      </section>
      <FeaturePanel item={custom} />
      <section className={block}>
        <Heading label="Development process">
          From first conversation to launch
        </Heading>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map(([name, detail], i) => (
            <li className="border-t border-emerald-400/50 pt-4" key={name}>
              <span aria-hidden className="font-mono text-emerald-300">
                0{i + 1}
              </span>
              <h3 className="my-2 font-semibold">{name}</h3>
              <p className="text-sm leading-6 text-slate-300">{detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={block + " grid gap-8 md:grid-cols-2"}>
        <div>
          <Heading label="Working together">Why Work With Me?</Heading>
          <p className={copy + " mt-5"}>
            I bring extensive industrial and technical experience to full-stack
            development. That helps me understand the day-to-day needs of
            engineering teams, manufacturers and technical consultancies.
          </p>
        </div>
        <div className="space-y-4 text-slate-300 leading-7">
          <p>
            You work directly with me, from the first conversation through
            handover. We agree clear deliverables and transparent pricing before
            development starts.
          </p>
          <p>
            I build with modern tools including React, Next.js and Python. I
            focus on performance, accessibility, testing and maintainable code
            so your software can remain reliable as your needs change.
          </p>
          <p>
            We agree who owns the code, accounts and content, and what you’ll
            need to manage them after launch.
          </p>
        </div>
      </section>
      <section className={block}>
        <Heading label="Before you start">Frequently Asked Questions</Heading>
        <div className="mt-6 divide-y divide-slate-800">
          {questions.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold hover:text-emerald-300">
                {q}
                <Plus
                  aria-hidden
                  size={20}
                  className="shrink-0 text-emerald-300 group-open:rotate-45"
                />
              </summary>
              <p className={copy + " max-w-3xl pb-6"}>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section
        className={block + " rounded-3xl bg-slate-900 px-5 py-12 text-center"}
      >
        <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Let’s Build Something That Works for Your Business
        </h2>
        <div className={copy + " mx-auto my-6 max-w-2xl space-y-3"}>
          <p>
            Whether you’re starting from scratch, improving an existing website
            or developing a custom application, I’d be happy to discuss how I
            can help.
          </p>
          <p>
            Get in touch to arrange a free initial consultation and receive a
            tailored proposal with no obligation.
          </p>
        </div>
        <Action primary />
      </section>
      <p className="mt-8 text-sm leading-6 text-slate-300">
        Pricing is based on the standard scope of each service. Final
        deliverables, costs and timescales are agreed before work begins. Domain
        registration, paid hosting, premium integrations, third-party
        subscriptions and work outside the agreed scope may incur additional
        charges. Technical audits provide findings and recommendations;
        remediation is quoted separately unless explicitly included.
      </p>
    </>
  );
}
