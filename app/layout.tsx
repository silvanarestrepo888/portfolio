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
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "https://localhost:3000"),
  title: {
    default: "Silvana Restrepo | Experience Architect",
    template: "%s | Silvana Restrepo",
  },
  description: "Portfolio of Silvana Restrepo — strategic design and product leadership that transforms business vision into human experiences across global markets.",
  keywords: ["Experience Architect", "Strategic Design", "Product Leadership", "UX Design", "Business Strategy", "Service Design", "Digital Transformation"],
  authors: [{ name: "Silvana Restrepo" }],
  openGraph: {
    title: "Silvana Restrepo | Experience Architect",
    description: "Strategic design and product leadership that transforms business vision into human experiences across global markets.",
    type: "website",
    images: [
      {
        url: "/silvana-portrait.png",
        width: 1200,
        height: 630,
        alt: "Silvana Restrepo — Experience Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Silvana Restrepo | Experience Architect",
    description: "Strategic design and product leadership that transforms business vision into human experiences.",
    images: ["/silvana-portrait.png"],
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
