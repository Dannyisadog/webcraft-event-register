import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const notoSansTc = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "FutureTech Conference 2026 | 台北科技年會",
  description:
    "FutureTech Conference 2026 於台北登場，集結開發者、設計師、創業者與科技愛好者，共同探索下一代技術趨勢。",
  keywords: ["科技大會", "台北", "開發者", "設計", "創業", "FutureTech 2026"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="scroll-smooth">
      <body
        className={`${notoSansTc.variable} bg-stone-50 text-zinc-900 antialiased`}
      >
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-stone-50 via-lime-50/20 to-stone-100">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_8%,rgba(16,185,129,0.16),transparent_35%),radial-gradient(circle_at_88%_4%,rgba(20,184,166,0.14),transparent_40%)]" />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
