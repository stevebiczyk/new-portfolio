// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar/NavBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.istvanbiczyk.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Istvan Biczyk | Freelance full-stack developer",
    description:
      "Business websites, custom applications and API integrations with React, Next.js and Python.",
    images: [{ url: "/HeroImage.jpg", alt: "Istvan Biczyk" }],
  },
  title: "Istvan Biczyk – Web Developer (React, Next.js, Python)",
  description:
    "Web and software developer building fast, clean web applications with React, Next.js, and Python. Available for full-time roles and freelance work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-slate-950 focus:p-3"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto max-w-5xl px-4 pb-16 pt-8 md:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
