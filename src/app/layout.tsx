import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import "mapbox-gl/dist/mapbox-gl.css";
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
  title: "LYT - Battery Management & Eco Tracking | Dallas-Fort Worth",
  description: "Track, manage, and responsibly dispose of batteries in the Dallas-Fort Worth area while making a positive environmental impact.",
  keywords: ["battery management", "eco tracking", "sustainability", "recycling", "environment", "Dallas", "Fort Worth", "DFW"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${poppins.variable} font-body antialiased dark bg-dark-bg-primary text-text-primary`} style={{ color: '#F5F5F5', backgroundColor: '#0D0D0D' }}>
        <AnimatedBackground>
          {children}
        </AnimatedBackground>
      </body>
    </html>
  );
}
