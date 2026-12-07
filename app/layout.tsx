import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { profile } from "./content";
import "./globals.css";

const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const display = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  title: `${profile.name} · Software Engineer`,
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
