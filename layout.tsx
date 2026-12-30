import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileOrderButton from "@/components/MobileOrderButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover", // important for iPhone notch / home bar
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  title: {
    default: "Trendy Eats | Southern Soul Food Truck | DFW",
    template: "%s | Trendy Eats",
  },
  description:
    "Trendy Eats is a mobile food truck specializing in authentic Southern soul food and comfort food. Order online, find our truck, or book catering in the DFW area.",
  keywords: [
    "Trendy Eats food truck",
    "soul food near me",
    "Southern comfort food",
    "food trucks near me",
    "soul food catering",
    "Plano food truck",
    "Dallas soul food",
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Trendy Eats",
  },
  openGraph: {
    title: "Trendy Eats | Southern Soul Food Truck",
    description:
      "Modern Southern soul food from our food truck. Order online or find us across the DFW Metroplex.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-brand-black safe-x">
        <Header />
        {/* Extra bottom padding so content never hides behind the sticky Order button + iPhone home bar */}
        <main className="flex-1 pb-28 md:pb-0">{children}</main>
        <Footer />
        <MobileOrderButton />
      </body>
    </html>
  );
}
