import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gaurav — Technology Enthusiast, AI/ML Explorer & Developer",
  description:
    "Interactive 3D digital portfolio of Gaurav — exploring artificial intelligence, machine learning, modern software engineering, and spatial web experiences.",
  keywords: [
    "Gaurav",
    "Portfolio",
    "Developer",
    "AI/ML",
    "Three.js",
    "Next.js",
    "Python",
    "Creative Technology",
  ],
  authors: [{ name: "Gaurav" }],
  creator: "Gaurav",
  openGraph: {
    title: "Gaurav — Developer & Aspiring AI/ML Engineer",
    description:
      "Interactive 3D digital portfolio exploring artificial intelligence, creative technology, and computational systems.",
    type: "website",
    locale: "en_US",
    siteName: "Gaurav Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav — Developer & Aspiring AI/ML Engineer",
    description:
      "Interactive 3D digital portfolio exploring artificial intelligence, creative technology, and computational systems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${barlowCondensed.variable} ${cormorantGaramond.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#050505] text-[#F4EDE1] font-sans antialiased selection:bg-[#FFD600] selection:text-[#050505]">
        {children}
      </body>
    </html>
  );
}
