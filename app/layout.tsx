import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "รถมือหนึ่ง-มือสอง - แพลตฟอร์มซื้อขายรถยนต์",
  description: "ซื้อขายรถยนต์มือหนึ่งและมือสองได้ง่าย ค้นหาและเปรียบเทียบรถยนต์ได้สะดวก",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <AuthProvider>
          <Navbar />
          <main className="flex-grow">
        {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
