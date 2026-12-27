import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { portfolioData } from "./data";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: portfolioData.hero.title,
  description: portfolioData.hero.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-black text-white font-sans">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
