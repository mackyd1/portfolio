import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Macdonald Nnadi",
    template: "%s · Macdonald Nnadi",
  },
  description:
    "Computer Engineering student at the University of Waterloo, graduating April 2027 and available for full-time roles from May 2027. Based in Toronto, ON.",
  keywords: [
    "Macdonald Nnadi",
    "software engineer",
    "University of Waterloo",
    "computer engineering",
    "portfolio",
  ],
  authors: [{ name: "Macdonald Nnadi" }],
  openGraph: {
    title: "Macdonald Nnadi",
    description:
      "Computer Engineering student at Waterloo, graduating April 2027 and available for new-grad SWE roles from May 2027.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
