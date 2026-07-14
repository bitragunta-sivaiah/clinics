import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://swasthyaclinic.in"),
  title: {
    default: "Swasthya Clinic | Dr. Ananya Rao, Guntur",
    template: "%s | Swasthya Clinic",
  },
  description:
    "Family medicine and diabetes care in Guntur, Andhra Pradesh. Dr. Ananya Rao offers unhurried consultations, in-house testing, and same-day appointments.",
  openGraph: {
    title: "Swasthya Clinic | Dr. Ananya Rao, Guntur",
    description:
      "Family medicine and diabetes care in Guntur. Same-day appointments, in-house lab testing, 14+ years of trusted care.",
    url: "https://swasthyaclinic.in",
    siteName: "Swasthya Clinic",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swasthya Clinic | Dr. Ananya Rao, Guntur",
    description: "Family medicine and diabetes care in Guntur, Andhra Pradesh.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
