import type { Metadata } from "next";
import { Marcellus, Mulish } from "next/font/google";
import settings from "@/content/settings.json";
import { searchTitle, searchDescription } from "@/content/developer";
import "./globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});

const mulish = Mulish({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-mulish",
});

export const metadata: Metadata = {
  // Resolves relative share-image URLs (og:image) on the apartment pages.
  metadataBase: new URL("https://casa-hilltopbreeze.com"),
  title: searchTitle,
  description: searchDescription,
  openGraph: {
    title: settings.siteName,
    description: searchDescription,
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
      <body className={`${marcellus.variable} ${mulish.variable}`}>
        {children}
      </body>
    </html>
  );
}
