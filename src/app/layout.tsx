import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Wais Pharma Private Limited | Trusted Pharmaceutical Partner",
  description:
    "Wais Pharma Private Limited delivers high-quality pharmaceutical products with a commitment to innovation, safety, and healthcare excellence.",
  keywords:
    "Wais Pharma, pharmaceutical, medicine, healthcare, OWAMOX, OWACEF, OWAFLAM, OWACID, OWACAL, OWAVIT, OWARID",
  openGraph: {
    title: "Wais Pharma Private Limited",
    description: "Trusted Pharmaceutical Partner — Science Meets Care",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
