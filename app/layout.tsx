import type { Metadata } from "next";
import { Marcellus, Mulish } from "next/font/google";
import settings from "@/content/settings.json";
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
  title: settings.metaTitle,
  description: settings.metaDescription,
  openGraph: {
    title: settings.siteName,
    description: settings.metaDescription,
    type: "website",
  },
};

// Stylesheet and script for the MyTourist booking calendar (see BookingCalendar).
// The script boots off DOMContentLoaded, so it has to be a plain deferred tag in
// the exported HTML: next/script only preloads it here and runs it after
// hydration, by which point that event has been and gone and the calendar never
// renders.
const bookingStyles =
  "https://cdn.mytourist.cloud/theme/libs/widgets/vanilla/core.css";
const bookingScript =
  "https://cdn.mytourist.cloud/theme/libs/widgets/vanilla/core.js";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${marcellus.variable} ${mulish.variable}`}>
        <link rel="stylesheet" href={bookingStyles} precedence="default" />
        <script src={bookingScript} defer />
        {children}
      </body>
    </html>
  );
}
