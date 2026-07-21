import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ConfiguratorProvider } from "@/context/ConfiguratorContext";
import { ToastProvider } from "@/context/ToastContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "RG's Jewelry | 10k & 14k Gold, Moissanite & Custom Jewelry | National City, CA",
  description: "RG’s Jewelry (@rg.jewelry_sd) — 10k/14k Gold 💫 & Premium Moissanite 💎. Custom Fine Jewelry, Engagement Rings, Luxury Timepieces & Expert Bench Repairs located at 2435 E Plaza Blvd, National City, California 91950. Store Hours: Mon-Fri (11am-7pm), Sat (11am-5pm).",
  keywords: "RG's Jewelry, rg.jewelry_sd, 10k Gold, 14k Gold, Moissanite, Custom Jewelry, Engagement Rings, Luxury Watches, Jewelry Repair, National City CA, 2435 E Plaza Blvd",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#fcfbf9] text-[#121212]">
        <Preloader />
        <ToastProvider>
          <CartProvider>
            <ConfiguratorProvider>
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </ConfiguratorProvider>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

