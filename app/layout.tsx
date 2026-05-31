import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CustomCursor } from "@/components/custom-cursor";
import { AnimatedBackground } from "@/components/animated-background";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Jeel Viradiya | Senior React Developer",
  description:
    "Senior React Developer specializing in high-performance, scalable web applications. Expert in React, Next.js, TypeScript, and modern frontend architecture.",
  keywords: [
    "React Developer",
    "Frontend Engineer",
    "Next.js",
    "TypeScript",
    "Full Stack Developer",
    "Web Development",
  ],
  authors: [{ name: "Jeel Viradiya" }],
  openGraph: {
    title: "Jeel Viradiya | Senior React Developer",
    description:
      "Building high-performance, scalable web applications with modern frontend technologies.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <AnimatedBackground />
        <CustomCursor />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
