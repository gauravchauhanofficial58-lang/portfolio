import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
  title: "Gaurav — Developer, AI Explorer & Interactive Web Builder",
  description:
    "Personal portfolio of Gaurav — exploring artificial intelligence, software architecture, and collaborative interactive web interfaces.",
  keywords: [
    "Gaurav",
    "Portfolio",
    "Developer",
    "Artificial Intelligence",
    "Python",
    "Next.js",
    "TypeScript",
    "GSAP",
    "Creative Development",
  ],
  authors: [{ name: "Gaurav" }],
  creator: "Gaurav",
  openGraph: {
    title: "Gaurav — Developer & AI Explorer",
    description:
      "Interactive personal portfolio featuring a collaborative multi-cursor Swarm Rebuild experience.",
    type: "website",
    locale: "en_US",
    siteName: "Gaurav Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav — Developer & AI Explorer",
    description:
      "Interactive personal portfolio featuring a collaborative multi-cursor Swarm Rebuild experience.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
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
      className={`dark ${archivo.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans antialiased selection:bg-[#FACC15] selection:text-[#09090B]">
        {children}
      </body>
    </html>
  );
}
