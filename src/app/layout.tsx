import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { AnimatedBackground } from "@/design-system/components/AnimatedBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "LYT - Battery Management & Eco Tracking",
  description: "Track, manage, and responsibly dispose of batteries while making a positive environmental impact.",
  keywords: ["battery management", "eco tracking", "sustainability", "recycling", "environment"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-body antialiased`} style={{ color: '#1A1A1A' }}>
        <AnimatedBackground>
          {children}
        </AnimatedBackground>
      </body>
    </html>
  );
}
