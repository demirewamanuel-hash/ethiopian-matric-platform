import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: {
    default: "Ethiopian Matric Prep",
    template: "%s | Ethiopian Matric Prep",
  },
  description:
    "Organized Grade 12 study notes and multiple-choice practice for the Ethiopian matric examination.",
};

export const viewport: Viewport = {
  themeColor: "#0f5e5a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} bg-background text-foreground antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
