import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono, Vazirmatn } from "next/font/google";
import { LocaleProvider } from "@/lib/LocaleProvider";
import "./globals.scss";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});
const fa = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fa",
});

export const metadata: Metadata = {
  title: "Helia Hasankhani — Frontend Developer",
  description:
    "Frontend developer specializing in Next.js, Three.js and GSAP for web, and Flutter for mobile.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${fa.variable}`}>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
