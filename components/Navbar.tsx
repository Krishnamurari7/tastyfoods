"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, Search, Moon, Sun } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "./ThemeProvider";

// 1. IMPORT ADD KAREIN
import { usePathname } from "next/navigation"; 

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 2. PATHNAME DEFINE KAREIN
  const pathname = usePathname();

  // Logic: Agar URL '/blog' se shuru hota hai to true return karega
  // Isse '/blog' aur '/blog/post-1' dono pe cart hide ho jayega.
  const isBlogPage = pathname?.startsWith("/blog"); 

  const cartContext = useCart();
  const themeContext = useTheme();

  const cartItems = cartContext?.cartItems || [];
  const theme = themeContext?.theme || "light";
  const toggleTheme = themeContext?.toggleTheme || (() => {});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Blog", href: "/blog" },
    { name: "Contacts", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      
      {/* 1. TOP BAR: Moving Text (Marquee) */}
      <div className="bg-[#022c22] text-[#d9f99d] h-10 overflow-hidden relative border-b border-green-800 z-50">
        <div className="absolute inset-0 flex items-center w-full">
          <div className="flex w-fit animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center font-semibold text-sm tracking-wide pr-10">
                <span className="mx-4">🌿 100% Organic From Nature</span>
                <span className="mx-4">✨ Fresh & Healthy Tasty Foods</span>
                <span className="mx-4">🥗 Farm Fresh Ingredients</span>
                <span className="mx-4">🌿 100% Organic From Nature</span>
                <span className="mx-4">🥗 Farm Fresh Ingredients</span>
                <span className="mx-4">🚚 Fast Delivery</span>
                <span className="mx-4">✨ Fresh & Healthy Tasty Foods</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`w-full transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-100 dark:border-gray-800"
            : "bg-white/80 dark:bg-gray-900/50 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* --- Logo Section --- */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="block relative">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Image
                    src="/logo.webp"
                    alt="Tasty Foods Delights"
                    width={160}
                    height={55}
                    className="h-10 sm:h-12 md:h-14 w-auto object-contain drop-shadow-sm"
                    priority
                  />
                </motion.div>
              </Link>
            </div>

            {/* --- Desktop Navigation --- */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="group relative py-2">
                  <span className="text-gray-700 dark:text-gray-200 font-medium hover:text-[#4ade80] transition-colors">
                    {link.name}
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4ade80] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* --- Right Actions --- */}
            <div className="flex items-center gap-2 sm:gap-4">
              
              {/* Search */}
              <Link href="/products" className="hidden sm:flex p-2 text-gray-600 dark:text-gray-300 hover:text-[#4ade80] transition-colors">
                <Search className="w-5 h-5" />
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 text-lime-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-lime-800 rounded-full transition-colors"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-yellow-400" />}
              </button>

              {/* 3. CART ICON: CONDITIONAL RENDERING LAGAYA */}
              {/* Agar 'isBlogPage' FALSE hai, tabhi ye dikhega */}
              {!isBlogPage && (
                <Link href="/cart" className="relative group">
                  <div className="p-2 text-gray-700 dark:text-gray-200 hover:text-[#4ade80] transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full shadow-sm">
                        {cartCount}
                      </span>
                    )}
                  </div>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* --- Mobile Dropdown Menu --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-1">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center w-full px-4 py-3 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-[#d9f99d]/20 hover:text-green-700 rounded-lg transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </header>
  );
}