import type { Metadata, Viewport } from "next";
import "./globals.css";

/* eslint-disable @next/next/no-page-custom-font -- App Router root layout shares these fonts site-wide. */

export const metadata: Metadata = {
  title: "Dotty World — A signal from another decade",
  description:
    "A little corner between Maple Street and the modern world. Meet Dotty, follow the clues, and explore the archive.",
  metadataBase: new URL("https://retrodotty.github.io/dotty-world/"),
  openGraph: {
    title: "Dotty World — A signal from another decade",
    description: "Stay curious. You never know what’s hiding behind the curtain.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ebdd",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
