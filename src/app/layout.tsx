import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Dancing_Script } from "next/font/google";
import "./globals.css";

const headlineFont = Space_Grotesk({ subsets: ["latin"], weight: ["300", "700"], variable: "--font-headline" });
const bodyFont = Manrope({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-body" });
const scriptFont = Dancing_Script({ subsets: ["latin"], weight: ["700"], variable: "--font-script" });

export const metadata: Metadata = {
  title: "Unique Woodworx | Bespoke Architectural Furniture",
  description: "Heirloom furniture architected with industrial rigor and artisan soul.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light overflow-x-hidden">
      <body className={`${headlineFont.variable} ${bodyFont.variable} ${scriptFont.variable} bg-[var(--color-surface)] font-body text-[var(--color-on-background)] m-0 p-0`}>
        {children}
      </body>
    </html>
  );
}
