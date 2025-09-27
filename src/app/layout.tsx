import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

// Playfair Display font with various weights including italic variants
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  // Include regular and italic styles with various weights
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UniSex Salon & Hair Studio - Elegance Redefined",
  description:
    "Discover timeless elegance with UniSex Salon & Hair Studio. Explore our exclusive collection of handcrafted beauty services, designed to captivate and inspire.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
