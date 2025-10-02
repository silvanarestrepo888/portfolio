import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Silvana | Experience Architect",
  description: "Portfolio of Silvana — sophisticated, human-centered strategic design and product leadership.",
  keywords: ["Experience Architect", "Strategic Design", "Product Leadership", "UX Design", "Business Strategy"],
  authors: [{ name: "Silvana Restrepo" }],
  openGraph: {
    title: "Silvana | Experience Architect",
    description: "Portfolio of Silvana — sophisticated, human-centered strategic design and product leadership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased text-foreground safe-y`}
      >
        {/* Dynamic Animations & Background System Implementation - v2.1 */}
        {children}
      </body>
    </html>
  );
}
