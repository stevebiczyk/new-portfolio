// src/components/navbar/Navbar.tsx
"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { DiCssdeck } from "react-icons/di";
import { FaBars } from "react-icons/fa";
import { Bio } from "@/data/contents";

const navItems = [
  { href: "/#about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

function NavLink({
  href,
  ...props
}: React.ComponentPropsWithoutRef<"a"> & { href: string }) {
  const pathname = usePathname();

  // Keep the current enquiry and let the browser handle same-page jumps.
  if (pathname === "/" && (href === "/" || href.startsWith("/#"))) {
    return <a href={href === "/" ? "#about" : href.slice(1)} {...props} />;
  }

  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      {...props}
    />
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const trigger = React.useRef<HTMLButtonElement>(null);
  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  return (
    <nav
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          close();
          trigger.current?.focus();
        }
      }}
      className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur"
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <NavLink
            href="/"
            onClick={close}
            className="flex items-center gap-2 text-slate-50"
          >
            <DiCssdeck size="2rem" />
            <span className="text-base font-semibold tracking-tight">
              Portfolio
            </span>
          </NavLink>
        </div>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-5 text-sm font-medium text-slate-200 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                className="transition hover:text-emerald-400 aria-[current=page]:text-emerald-300"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop GitHub button */}
        <div className="hidden lg:flex">
          <a
            href={Bio.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-emerald-400 px-4 py-1.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            GitHub Profile
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          ref={trigger}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "mobile-menu" : undefined}
          onClick={toggle}
          className="inline-flex items-center justify-center rounded-full p-2 text-slate-200 focus-visible:ring-2 focus-visible:ring-emerald-300 transition hover:bg-slate-800 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="max-h-[75dvh] overflow-y-auto border-b border-slate-800 bg-slate-950/95 lg:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 pb-4 pt-2">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={close}
                className="text-sm font-medium text-slate-200 transition hover:text-emerald-400"
              >
                {item.label}
              </NavLink>
            ))}

            <a
              href={Bio.github}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="mt-2 inline-flex w-max items-center rounded-full border border-emerald-400 px-4 py-1.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400 hover:text-slate-950"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
