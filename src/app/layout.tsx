import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import SmoothScroll from "@/components/common/SmoothScroll/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Idream | Film & Entertainment Infrastructure",
  description:
    "Shaping the future of film and entertainment infrastructure. Pioneering world-class production facilities and strategic investments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="w-full max-w-full overflow-x-hidden">
        <SmoothScroll>
          <Header />

          <main className="w-full overflow-x-hidden">{children}</main>

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}