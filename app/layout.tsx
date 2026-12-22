import type { Metadata } from "next";
import {
  DM_Mono,
  Syne,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import GitHubProfileCard from "@/components/GitHubProfileCard";



const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ghabriel Theo Petra Sagala | Software Engineer",
    template: "%s | Ghabriel",
  },
  description:
    "Portfolio of Ghabriel Theo Petra Sagala, Fullstack Developer & Tech Enthusiast specializing in modern web interfaces, IoT systems, and cloud architecture.",
  keywords: [
    "Frontend Developer",
    "UI Developer",
    "Fullstack Developer",
    "Next.js",
    "React",
    "Portfolio",
    "Ghabriel",
    "Software Engineer",
    "IoT",
  ],
  authors: [{ name: "Ghabriel Theo Petra Sagala" }],
  creator: "Ghabriel Theo Petra Sagala",
  metadataBase: new URL("https://ghabriel-portofolio.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ghabriel-portofolio.vercel.app",
    siteName: "Ghabriel Portfolio",
    title: "Ghabriel Theo Petra Sagala | Software Engineer",
    description:
      "Portfolio of Ghabriel Theo Petra Sagala, Fullstack Developer & Tech Enthusiast.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ghabriel Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghabriel Theo Petra Sagala | Software Engineer",
    description:
      "Portfolio of Ghabriel Theo Petra Sagala, Fullstack Developer & Tech Enthusiast.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-type="software" data-radius="soft" data-buttons="arrow" data-motion="on" data-effects="on">
      <head>
        <link rel="canonical" href="https://ghabriel-portofolio.vercel.app" />
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
      </head>
      <body
        className={`${syne.variable} ${jakarta.variable} ${dmMono.variable} relative flex min-h-screen flex-col bg-obsidian font-body text-ink antialiased overflow-x-clip`}
      >
        <div className="bg-grid" aria-hidden="true" />
        <div className="bg-mesh" aria-hidden="true">
          <div className="bg-mesh__layer bg-mesh__layer--1" />
          <div className="bg-mesh__layer bg-mesh__layer--2" />
          <div className="bg-mesh__layer bg-mesh__layer--3" />
        </div>
        <Navbar />
        <BackgroundEffects reducedMotion={false} />
        <div id="spotlight-cursor-host" className="pointer-events-none fixed inset-0 z-[999]" aria-hidden="true" />
        <main className="relative w-full flex-1 overflow-x-clip bg-obsidian text-ink">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
