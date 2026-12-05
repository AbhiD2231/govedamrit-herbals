
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GoVedAmrit Herbals | Traditional Herbal Wellness",
    template: "%s | GoVedAmrit Herbals",
  },
  description:
    "Discover GoVedAmrit Herbals. Explore our herbal wellness products and learn about their ingredients and traditional uses.",

  openGraph: {
    title: "GoVedAmrit Herbals",
    description:
      "Explore traditional herbal wellness with GoVedAmrit Herbals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
