import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BluePearl Group | Creating Homes You Can Believe In",
  description: "Transforming your vision with quality homes. Discover thoughtful architecture, premium craftsmanship, and modern living with BluePearl Group.",
  metadataBase: new URL("https://bluepearlgroup.example"),
  openGraph: {
    title: "BluePearl Group | Quality Homes",
    description: "Creating homes you can believe in.",
    type: "website",
    images: ["/bluepearl-poster.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
