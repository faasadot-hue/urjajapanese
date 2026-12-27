import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import WhatsAppWidget from "@/components/global/WhatsAppWidget";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://urjalearning.com"),
  title: {
    default: "Japanese Language Course & Japan Career Programs India | URJA",
    template: "%s | URJA"
  },
  description: "Structured Japanese training N5–N1, business Japanese, and Japan career programs for students and professionals. 7,000+ trained.",
  openGraph: {
    title: "Japanese Language Course & Japan Career Programs India | URJA",
    description: "Structured Japanese training N5–N1, business Japanese, and Japan career programs for students and professionals. 7,000+ trained.",
    type: "website",
    locale: "en_IN",
    siteName: "URJA",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Japanese Language Course & Japan Career Programs India | URJA",
    description: "Structured Japanese training N5–N1, business Japanese, and Japan career programs for students and professionals. 7,000+ trained.",
  },
  alternates: {
    canonical: "/",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Global Watercolor Background */}
        <div className="fixed inset-0 -z-50 pointer-events-none bg-background">
          <Image 
            src="/images/watercolor-bg.jpg" 
            alt="Japanese Watercolor Background" 
            fill 
            className="object-contain" 
            priority
            quality={80}
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>

        <Header />
        <main className="min-h-screen pt-20 flex flex-col relative z-0">
          {children}
        </main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
