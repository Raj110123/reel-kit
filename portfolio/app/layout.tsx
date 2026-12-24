import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, images: [{ url: "/og.png", width: 1200, height: 630, alt: site.title }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#35101d", colorScheme: "dark" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="nav wrap">
          <Link href="/" className="brand">Raj Rizvi</Link>
          <nav aria-label="Main">
            <Link href="/#projects">Projects</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#skills">Skills</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <a className="btn small" href={site.resume}>Resume</a>
        </header>
        <main id="main">{children}</main>
        <footer className="wrap foot">
          <p>© 2026 {site.name}, Mumbai</p>
          <p><a href={site.github}>GitHub</a> <a href={site.linkedin}>LinkedIn</a> <a href={`mailto:${site.email}`}>Email</a></p>
        </footer>
      </body>
    </html>
  );
}
