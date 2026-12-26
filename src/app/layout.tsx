import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "@/styles/globals.scss";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Aniket Pal — Full-Stack, AI/ML & 3D Web Developer",
  description:
    "Portfolio of Aniket Pal — B.Tech CSE (Networks) at UEM Kolkata. Building scalable full-stack platforms, AI/ML engines & interactive 3D web experiences.",
  keywords: [
    "Aniket Pal",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "Three.js",
    "Next.js",
    "UEM Kolkata",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
