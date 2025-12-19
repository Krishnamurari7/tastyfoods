"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Phone, 
  Mail, 
  ArrowRight,
  Send
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  const socialIcons = [
    { icon: Facebook, href: "https://www.facebook.com/tastyfoodsdelight", label: "Facebook", color: "hover:bg-[#1877F2]" },
    { icon: Instagram, href: "https://www.instagram.com/tastyfoodsdelights/", label: "Instagram", color: "hover:bg-[#E4405F]" },
    { icon: Youtube, href: "https://www.youtube.com/@TastyFoodsDelights", label: "Youtube", color: "hover:bg-[#FF0000]" },
    { icon: Twitter, href: "https://x.com/TastyFoodsde", label: "Twitter", color: "hover:bg-[#1DA1F2]" },
  ];

  const footerLinks = {
    about: [
      { name: "Our Story", href: "/about" },
      { name: "Blog", href: "/blog" },
    ],
    support: [
      { name: "Contact Us", href: "/contact" },
      { name: "Shipping & Returns", href: "/shipping" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  };

  if (!mounted) return null;

  return (
    <footer className="relative bg-gradient-to-b from-green-50 to-white dark:from-[#052e16] dark:to-[#021c0e] text-green-900 dark:text-white pt-20 pb-10 overflow-hidden border-t border-green-200 dark:border-green-900">
      
      {/* Background Patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5 dark:opacity-10">
        <svg className="absolute -top-24 -right-24 w-96 h-96 text-green-600" fill="currentColor" viewBox="0 0 200 200">
            <path fill="#84cc16" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.3,-46.6C90.8,-34.1,96.9,-19.2,95.8,-4.9C94.7,9.3,86.3,22.9,76.1,34.5C65.9,46.1,53.9,55.7,40.9,62.3C27.9,68.9,14,72.5,-0.6,73.5C-15.2,74.5,-30.4,72.9,-44.1,66.6C-57.8,60.3,-70,49.3,-78.4,36C-86.8,22.7,-91.3,7.1,-89.1,-7.4C-86.9,-21.9,-78,-35.3,-66.6,-45.3C-55.2,-55.3,-41.3,-61.9,-27.6,-69.4C-13.9,-76.9,-0.4,-85.3,14.2,-87.3C28.8,-89.3,57.6,-85,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      <motion.div 
        className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <motion.div className="lg:col-span-4 space-y-6" variants={itemVariants}>
            <Link href="/" className="inline-block">
              <div className="bg-white/80 dark:bg-white/10 backdrop-blur-sm p-3 rounded-xl inline-block border border-green-100 dark:border-green-800 shadow-sm">
                <Image
                    src="/logo.webp" 
                    alt="Tasty Foods Delights"
                    width={160}
                    height={70}
                    className="h-12 w-auto object-contain" 
                />
              </div>
            </Link>
            
            <p className="text-green-700/80 dark:text-gray-300 text-sm leading-relaxed font-medium max-w-sm">
              Tasty Foods Delights specializes in healthy, plant-based foods. High-quality Paneer, Tofu, and organic essentials crafted for nutrition and taste.
            </p>

            <div className="space-y-4 pt-2">
              <a href="tel:+919199996330" className="flex items-center gap-4 group p-3 rounded-xl bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-transparent hover:border-green-200 dark:hover:border-green-700 transition-all shadow-sm hover:shadow-md">
                <div className="p-2.5 bg-gradient-to-br from-green-400 to-green-600 rounded-lg text-white shadow-lg shadow-green-500/30">
                    <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-green-600 dark:text-green-400 font-semibold uppercase tracking-wider">Call Us</p>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-100 group-hover:text-green-700 dark:group-hover:text-green-300 transition-colors">+91 9199996330</p>
                </div>
              </a>
              
              <a href="mailto:info@tastyfoodsdelights.com" className="flex items-center gap-4 group p-3 rounded-xl bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-transparent hover:border-green-200 dark:hover:border-green-700 transition-all shadow-sm hover:shadow-md">
                <div className="p-2.5 bg-gradient-to-br from-green-400 to-green-600 rounded-lg text-white shadow-lg shadow-green-500/30">
                    <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-green-600 dark:text-green-400 font-semibold uppercase tracking-wider">Email Us</p>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-100 group-hover:text-green-700 dark:group-hover:text-green-300 transition-colors">info@tastyfoodsdelights.com</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Links Sections */}
          <motion.div className="lg:col-span-2 md:pl-8" variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              Company
              <span className="w-2 h-2 rounded-full bg-[#84cc16]"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-green-700/80 dark:text-gray-300 hover:text-[#65a30d] dark:hover:text-[#bef264] text-sm font-medium transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-[#84cc16]" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              Support
              <span className="w-2 h-2 rounded-full bg-[#84cc16]"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                   <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-green-700/80 dark:text-gray-300 hover:text-[#65a30d] dark:hover:text-[#bef264] text-sm font-medium transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-[#84cc16]" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter + Social Icons Moved Here */}
          <motion.div className="lg:col-span-4 space-y-8" variants={itemVariants}>
            <div className="bg-white dark:bg-[#0a381e] p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-green-100 dark:border-[#14532d] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#84cc16]/10 rounded-full blur-2xl group-hover:bg-[#84cc16]/20 transition-all duration-500"></div>

              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white relative z-10">Stay Updated</h3>
              <p className="text-green-600 dark:text-green-300/80 text-sm mb-6 relative z-10">
                Stay ahead in the organic trade market. Join our newsletter for exclusive export deals and supply solutions.
              </p>
              
              <form className="relative z-10 space-y-3">
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full pl-4 pr-12 py-3 bg-gray-50 dark:bg-black/20 border border-green-200 dark:border-green-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#84cc16] focus:border-transparent text-sm placeholder:text-gray-400 transition-all"
                  />
                  <Mail className="absolute right-4 top-3.5 w-5 h-5 text-gray-400" />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#84cc16] text-[#052e16] rounded-xl hover:bg-[#65a30d] dark:hover:bg-[#a3e635] shadow-lg shadow-green-500/20 font-bold text-sm uppercase tracking-wide transition-all duration-300"
                >
                  Subscribe Now <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </div>

            {/* Social Icons Section (Now under Newsletter) */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest px-1">Follow Us</h3>
              <div className="flex flex-wrap gap-3">
                {socialIcons.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.1 }}
                      className={`w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-[#14532d] text-green-800 dark:text-green-100 shadow-sm border border-green-100 dark:border-green-800 transition-colors duration-300 ${social.color} hover:text-white dark:hover:text-white`}
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- Bottom Bar --- */}
        <motion.div 
          className="mt-16 pt-8 border-t border-green-200 dark:border-[#14532d] flex flex-col md:flex-row justify-between items-center gap-6"
          variants={itemVariants}
        >
          <div className="text-center md:text-left">
             <p className="text-green-600 dark:text-green-400/60 text-xs font-medium">
               © {currentYear} Tasty Foods Delights. All rights reserved.
             </p>
          </div>
          
          <div className="flex gap-6 text-xs font-medium text-green-600 dark:text-green-400/60">
            <Link href="/privacy" className="hover:text-green-800 dark:hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}