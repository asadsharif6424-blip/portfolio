import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Floating } from "@/components/floating";
import { site } from "@/content/site";
import { baseUrl } from "@/lib/url";

const description = "AI/ML Engineer portfolio: intelligent systems, AI applications, machine learning and software projects.";
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description,
  openGraph: { title: `${site.name} | ${site.title}`, description, type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: site.title, url: baseUrl };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Nav />
        <main id="main" className="min-h-[75vh]">{children}</main>
        <footer className="border-t border-white/10 py-8 pb-40 text-center text-sm text-muted">© {new Date().getFullYear()} {site.name}</footer>
        <Floating />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
