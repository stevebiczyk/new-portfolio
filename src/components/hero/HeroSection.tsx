// src/components/hero/HeroSection.tsx
"use client";

import Typewriter from "typewriter-effect";
import Image from "next/image";
import { Bio } from "@/data/contents";

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden border-b border-slate-800 bg-slate-900/70 hero-clip"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-fuchsia-500/10 via-transparent to-sky-500/10" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-10 md:py-16 md:flex-row md:items-center md:px-8">
        {/* Left: text */}
        <div className="flex-1 space-y-6">
          <p className="text-sm font-medium text-emerald-300">
            Independent full-stack developer
          </p>

          <div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
              Hi, I&apos;m {Bio.name}.
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-lg font-semibold text-slate-100 md:text-2xl">
              <span className="sr-only motion-reduce:not-sr-only">
                {Bio.roles[0]}
              </span>
              <span aria-hidden="true" className="motion-reduce:hidden">
                I&apos;m a
              </span>
              <div
                className="grid text-emerald-400 motion-reduce:hidden [&>*]:col-start-1 [&>*]:row-start-1"
                aria-hidden="true"
              >
                {/* Reserve the full role width so typing cannot shift section anchors. */}
                {Bio.roles.map((role) => (
                  <span key={role} className="invisible">
                    {role}|
                  </span>
                ))}
                <Typewriter
                  options={{
                    strings: Bio.roles,
                    autoStart: true,
                    loop: false,
                  }}
                />
              </div>
            </div>
          </div>

          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            {Bio.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
            >
              Discuss a project
            </a>
            <a
              href={Bio.CV}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-500 px-5 py-3 text-sm font-semibold hover:border-emerald-300"
            >
              See my CV
            </a>
          </div>

          {/* Quick facts (hire-signal for employers + clients) */}
          <dl className="mt-4 grid gap-4 text-xs text-slate-400 sm:grid-cols-3">
            <div>
              <dt className="font-medium text-slate-200">What I build</dt>
              <dd>Personal websites, blogs, modern e-commerce applications</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-200">My core stack</dt>
              <dd>React, Next.js, TypeScript, Python</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-200">How I work</dt>
              <dd>Design → build → deploy → maintain</dd>
            </div>
          </dl>
        </div>

        {/* Right: image */}
        <div className="flex flex-1 justify-center md:justify-end">
          <div className="relative h-52 w-52 overflow-hidden rounded-full border-2 border-emerald-400 shadow-lg shadow-emerald-500/30 sm:h-64 sm:w-64 md:h-80 md:w-80">
            <Image
              src="/HeroImage.jpg"
              alt="Istvan Biczyk"
              fill
              sizes="(max-width: 639px) 208px, (max-width: 767px) 256px, 320px"
              className="object-cover"
              preload
            />
          </div>
        </div>
      </div>
    </section>
  );
}
