import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { OPENING_SCRIPT } from "@/components/opening";
import { SmoothScroll } from "@/components/SmoothScroll";
import { brand } from "@/content";
import "./globals.css";

const jost = localFont({ src: "../fonts/Jost.woff2", variable: "--font-jost", weight: "100 900", display: "swap" });
const figtree = localFont({ src: "../fonts/Figtree.woff2", variable: "--font-figtree", weight: "300 900", display: "swap" });

export const metadata: Metadata = {
  title: brand.title,
  description: brand.description,
  // A demo should stay out of search engines. Remove this line when the site is real.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#edf3f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The opening adds a class before React loads, hence suppressHydrationWarning.
    <html lang="en" className={`${jost.variable} ${figtree.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: OPENING_SCRIPT }} />
        <a href="#main" className="sr-only z-50 bg-white px-4 py-3 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
