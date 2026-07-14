import type { Metadata } from "next";
import { Geist, Geist_Mono, Limelight, Stick } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const limelight = Limelight({
  variable: "--font-limelight",
  weight: "400",
  subsets: ["latin"],
});

const stick = Stick({
  variable: "--font-stick",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mu8ic",
  description: "YouTube動画のためのBGMを、AIが瞬時に生成。著作権フリーで、あなたの映像にぴったりの一曲を。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${limelight.variable} ${stick.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
