import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Hu & Swain Partners | One-on-One DECA Coaching — Train to Win at ICDC",
  description:
    "One-on-one DECA training from coaches who've been on the international stage. Roleplay, exam and case prep that took A.Y. Jackson DECA from 10 to 22 ICDC qualifiers.",
  keywords: ["DECA coaching", "DECA tutoring", "ICDC", "DECA roleplay", "DECA exam prep", "high school DECA"],
  openGraph: {
    title: "Hu & Swain Partners — Train to Win at ICDC",
    description: "One-on-one DECA training from coaches who've been on the international stage.",
    images: ["/images/icdc-2nd-place.jpg"],
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a1220",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
