import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Vikas Shrivastav | Product Management Portfolio",
    template: "%s | Vikas Shrivastav",
  },
  description: "Product portfolio of Vikas Shrivastav, featuring NextLeap case studies in consumer growth, AI discovery, service selection, and grounded answers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}