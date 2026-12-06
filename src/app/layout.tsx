import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { ThemeProvider } from "../components/Home/theme-provider";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/Home/Footer";
import TopologyWrap from "../components/Home/TopologyWrap";

const sans = localFont({
  src: "./fonts/overpass-latin.woff2",
  variable: "--font-sans",
});

const serif = localFont({
  src: "./fonts/old-standard-latin.woff2",
  weight: "400",
  variable: "--font-serif",
});

const mono = localFont({
  src: "./fonts/overpass-mono-latin.woff2",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Zechen Yang | Young",
  description:
    "Melbourne-based IT postgraduate with experience in full-stack development, AI, testing, automation, and cloud deployment.",
  keywords:
    "Zechen Yang, Young, full-stack developer, artificial intelligence, Next.js, React, Python, University of Melbourne, UNSW",
  icons: {
    icon: "/images/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <TopologyWrap>
            <Navbar />
            <main className="font-sans flex-grow flex items-center justify-center w-full">
              {children}
            </main>
            <Footer />
          </TopologyWrap>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
