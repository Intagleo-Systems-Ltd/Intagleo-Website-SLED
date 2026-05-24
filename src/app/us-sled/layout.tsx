import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "U.S. Public Sector — Intagleo Systems",
  description:
    "Intagleo Systems is the engineering partner U.S. state, local, and education agencies bring in to modernize legacy systems, migrate to the cloud, and rebuild citizen-facing services.",
};

export default function SledLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${interTight.variable} ${jetbrainsMono.variable}`}>
      {children}
    </div>
  );
}
