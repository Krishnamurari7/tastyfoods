'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Mail, Server, Info, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Note: 'metadata' export is not supported in 'use client' components in Next.js App Router.
// You should move the metadata to a parent layout.js or a separate page wrapper.

export default function PrivacyPage() {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 relative overflow-hidden font-sans">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-orange-50 to-transparent -z-10" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-20 left-20 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

      <motion.div 
        className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Navigation / Logo Header */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-between mb-12">
           {/* Logo Combination
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="h-12 w-12 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-600/20">
              <span className="font-bold text-xl">TF</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 leading-tight">Tasty Foods</h2>
              <p className="text-xs text-orange-600 font-medium tracking-wide">DELIGHTS STORE</p>
            </div>
          </div> */}
          
          <Link href="/" className="group flex items-center text-sm font-medium text-gray-500 hover:text-lime-600 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        {/* Main Card */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-lime-800 to-lime-500 px-8 py-10 md:px-12 md:py-14 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 p-12 opacity-5 transform translate-x-10 -translate-y-10">
              <Shield size={200} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 relative z-10">Privacy Policy</h1>
            <div className="flex items-center gap-2 text-gray-300 text-sm relative z-10">
              <span className="bg-gray-700/50 px-3 py-1 rounded-full border border-gray-600">
                Last updated: December 2025
              </span>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-8 md:p-12 space-y-10">
            
            {/* Section 1 */}
            <section className="group">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <Info size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">1. Introduction</h2>
              </div>
              <p className="text-gray-600 leading-relaxed pl-14">
                Welcome to <strong>Tasty Foods Delights</strong>. We are committed to protecting your personal information and your right to privacy. When you visit our website, we appreciate that you are trusting us with your personal information. We take this responsibility seriously.
              </p>
            </section>

            <hr className="border-gray-100" />

            {/* Section 2 */}
            <section className="group">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-100 transition-colors">
                  <Eye size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">2. Information We Collect</h2>
              </div>
              <div className="pl-14 space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {['Name and Contact Data', 'Credentials', 'Payment Data', 'Usage History'].map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
                      <div className="w-2 h-2 bg-lime-400 rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Section 3 */}
            <section className="group">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-100 transition-colors">
                  <Server size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">3. How We Use Your Information</h2>
              </div>
              <p className="text-gray-600 leading-relaxed pl-14">
                We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
              </p>
            </section>

            <hr className="border-gray-100" />

            {/* Section 4 */}
            <section className="group">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-50 text-lime-600 rounded-lg group-hover:bg-orange-100 transition-colors">
                  <Mail size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">4. Contact Us</h2>
              </div>
              <div className="pl-14">
                <p className="text-gray-600 mb-4">
                  If you have questions or comments about this policy, please do not hesitate to contact us.
                </p>
                <a 
                  href="mailto:support@tastyfoodsdelights.com" 
                  className="inline-flex items-center gap-2 text-lime-600 font-semibold bg-lime-50 px-6 py-3 rounded-lg hover:bg-lime-100 transition-colors"
                >
                  <Mail size={18} />
                  support@tastyfoodsdelights.com
                </a>
              </div>
            </section>

          </div>
          
          {/* Footer of Card
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              © 2025 Tasty Foods Delights. All rights reserved.
            </p>
          </div> */}
        </motion.div>
      </motion.div>
    </div>
  );
}