import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanad AI — سند | Emergency First-Aid Assistant",
  description:
    "AI-powered emergency first-aid guidance for crisis situations in Lebanon. Get step-by-step instructions when ambulances are delayed. مساعد إسعافات أولية ذكي للطوارئ.",
  keywords: [
    "first aid",
    "emergency",
    "Lebanon",
    "crisis",
    "AI assistant",
    "إسعافات أولية",
    "طوارئ",
    "لبنان",
  ],
  authors: [{ name: "Sanad AI Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
