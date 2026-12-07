import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "Matric Prep",
  description:
    "Study notes, practice questions, and progress tracking for Ethiopian Matric exam preparation.",
};

export const viewport: Viewport = {
  themeColor: "#0f5e5a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} bg-background`}>
      <body className="font-sans text-foreground antialiased">{children}</body>
    </html>
  );
}
