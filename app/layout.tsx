import type { Metadata } from "next";
import "./globals.css";
import {Guide} from "@/components/guide";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nikhil Chhetri — Applied AI & Full-Stack Portfolio",
  description:
    "Engineering case studies by Nikhil Chhetri across applied AI, robotics, full-stack development, and cloud infrastructure.",
  keywords: [
    "Nikhil Chhetri",
    "Creative Developer",
    "AI Systems",
    "Robotics",
    "Three.js",
    "Interactive 3D",
    "GSAP",
    "Next.js",
  ],
  authors: [{ name: "Nikhil Chhetri" }],
  creator: "Nikhil Chhetri",
  openGraph: {
    type: "website",
    images: [
      {
        url: "/share/portfolio",
        width: 1200,
        height: 630,
        alt: "Nikhil Chhetri portfolio",
      },
    ],
    locale: "en_US",
    url: siteUrl,
    siteName: "Nikhil Chhetri Portfolio",
    title: "Nikhil Chhetri — Applied AI & Full-Stack Portfolio",
    description:
      "Engineering case studies across applied AI, robotics, full-stack development, and cloud infrastructure.",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/share/portfolio"],
    title: "Nikhil Chhetri — Applied AI & Full-Stack Portfolio",
    description:
      "Engineering case studies across applied AI, robotics, full-stack development, and cloud infrastructure.",
  },
  icons: {
    icon: "/nc.svg",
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
      className={`${GeistSans.variable} ${GeistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent/30 selection:text-white">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{const d=document.documentElement,m=matchMedia('(prefers-color-scheme: light)'),sync=()=>{const t=localStorage.getItem('portfolio-theme')||'dark';d.dataset.theme=t==='system'?(m.matches?'light':'dark'):t};sync();m.addEventListener('change',sync);d.dataset.mode=localStorage.getItem('portfolio-mode')||'standard'}catch{}",
          }}
        />
        {children}
        <Guide/>
        <Analytics />
      </body>
    </html>
  );
}
