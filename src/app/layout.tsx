import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ArcadeCabinet } from "@/components/arcade/ArcadeCabinet";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pretty in Pain Studio",
  description: "Personal creative studio — games, art, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ArcadeCabinet>{children}</ArcadeCabinet>
      </body>
    </html>
  );
}
