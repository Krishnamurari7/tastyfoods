import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// 1. Yahan Import add kiya hai
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Tasty Foods Delights - New Different Food Ideas",
  description: "Discover fresh, premium products with elegant design and seamless shopping experience. New different food ideas for your delight.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <CartProvider>
            <Navbar />
            
            {/* UPDATE: Added pt-[110px] (mobile) and md:pt-[125px] (desktop) */}
            {/* Yeh padding navbar ke fixed height ko cover karegi taaki banner na chupe */}
            <main className="min-h-screen pt-[110px] md:pt-[125px]">
              {children}
            </main>
            
            <Footer />

            {/* 2. Component yahan lagaya hai taaki ye sabse upar dikhe */}
            <FloatingWhatsApp />
            
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}