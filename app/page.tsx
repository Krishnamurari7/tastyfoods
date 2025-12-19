"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Leaf,
  ShieldCheck,
  Truck,
  Play,
  X,
  Quote
} from "lucide-react";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

// --- DATA: Testimonials ko component ke bahar ya andar define kar sakte hain ---
const testimonials = [
  {
    id: 1,
    name: "Amit Sharma",
    role: "Business Man",
    content: "The quality is exceptional and the design is exactly what I was looking for. Highly recommend to everyone looking for organic food!",
    rating: 5,
  },
  {
    id: 2,
    name: "Krishna Gupta",
    role: "Teacher",
    content: "Fast shipping and premium products. This store has become my go-to for quality tofu and soya chunks. Very satisfied.",
    rating: 5,
  },
  {
    id: 3,
    name: "Harshit Kumar",
    role: "Photographer",
    content: "Beautiful packaging and attention to detail. The customer service is outstanding too! The taste is very authentic.",
    rating: 5,
  },
  {
    id: 4,
    name: "Priya Singh",
    role: "Nutritionist",
    content: "As a nutritionist, I highly value the purity of these products. The protein content in their Tofu is exactly what I recommend.",
    rating: 5,
  },
  {
    id: 5,
    name: "Rohan Das",
    role: "Gym Trainer",
    content: "Best source of plant protein. I use it daily for my post-workout meals. The texture stays soft even after cooking.",
    rating: 4,
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // --- Testimonial Slider States ---
  const [testiIndex, setTestiIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  const featuredProducts = products.slice(0, 6);

  // --- RESPONSIVE HANDLER FOR CAROUSEL ---
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerPage(3); // Desktop
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(2); // Tablet
      } else {
        setItemsPerPage(1); // Mobile
      }
    };

    // Initial check
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- HERO SLIDER DATA ---
  const heroSlides = [
    {
      id: 1,
      imageDesktop: "/banner.jpg",
      imageMobile: "/Product1.png",
      button2: "DISCOVER MORE",
    },
    {
      id: 2,
      imageDesktop: "/banner2.jpg",
      imageMobile: "/Product2.png",
      button2: "DISCOVER MORE",
    },
  ];

  const tofuFeatures = [
    {
      title: "QUALITY YOU CAN TRUST",
      desc: "Tasty Foods Delights delivers pure, safe, and consistently high-quality products through strict sourcing, hygienic processing, and transparent production.",
    },
    {
      title: "FRESHNESS & PURITY",
      desc: "Freshness and purity are the heart of every high-quality soya product, and they play a crucial role in delivering the true nutritional value that soya is known for.",
    },
    {
      title: "SOFT TEXTURE & RICH TASTE",
      desc: "Tasty Foods Delights Paneer/Tofu is known for its smooth, soft, and creamy texture. Whether you grill it, fry it, or add it to gravy — it stays tender and flavorful.",
    },
    {
      title: "HIGH PROTEIN, HIGH NUTRITION",
      desc: "Packed with protein, calcium, and essential nutrients, our tofu helps build strength and supports a healthy diet — perfect for families, fitness lovers, and children alike.",
    },
  ];

  const stats = [
    { value: "99.9%", title: "PREMIUM QUALITY", desc: "Pure, natural, and premium always." },
    { value: "24/7", title: "CUSTOMER SUPPORT", desc: "Our support team, 24 hours a day." },
    { value: "100%", title: "HAPPY CUSTOMER", desc: "Your happiness is our success." },
  ];

  const features = [
    { icon: <Leaf className="w-6 h-6" />, title: "100% Organic", desc: "Sourced directly from certified organic farms." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Quality Verified", desc: "Every batch undergoes strict quality checks." },
    { icon: <Truck className="w-6 h-6" />, title: "Fast Delivery", desc: "Freshness delivered to your doorstep within 24hrs." }
  ];

  // Hero Slider Logic
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, currentSlide]);


  // --- TESTIMONIAL SLIDER LOGIC ---
  const maxTestiIndex = testimonials.length - itemsPerPage;

  const nextTesti = () => {
    setTestiIndex((prev) => (prev >= maxTestiIndex ? 0 : prev + 1));
  };

  const prevTesti = () => {
    setTestiIndex((prev) => (prev <= 0 ? maxTestiIndex : prev - 1));
  };

  return (
    <div>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[85vh] md:h-[90vh] overflow-hidden bg-black group ">
        <AnimatePresence initial={false} >
          {heroSlides.map((slide, index) => (
            index === currentSlide && (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 z-0"
              >
                {/* Desktop Image */}
                <div className="hidden md:block relative w-full h-full">
                  <Image
                    src={slide.imageDesktop}
                    alt="Desktop Banner"
                    fill
                    className="object-cover"
                    priority={index === 0}
                    quality={90}
                  />
                </div>
                {/* Mobile Image */}
                <div className="block md:hidden relative w-full h-full">
                  <Image
                    src={slide.imageMobile}
                    alt="Mobile Banner"
                    fill
                    className="object-cover object-center"
                    priority={index === 0}
                    quality={90}
                  />
                </div>

                {/* <div className="absolute inset-0 bg-black/30 md:bg-black/20" /> */}

                <div className="absolute inset-0 flex items-end justify-center pb-20 md:pb-24 px-6">
                  <div className="max-w-7xl w-full mx-auto">
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="flex flex-col gap-6 items-center text-center"
                    >
                      <Link href="/products">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-8 py-3 md:px-10 md:py-4 bg-green-600 hover:bg-green-700 text-white text-sm md:text-lg font-bold uppercase tracking-widest shadow-xl rounded-sm transition-all border border-green-500"
                        >
                          {slide.button2}
                        </motion.button>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        <button onClick={prevSlide} className="hidden md:flex absolute top-1/2 left-4 md:left-8 -translate-y-1/2 p-3 bg-black/20 hover:bg-white/10 backdrop-blur-md rounded-full text-white transition-all z-20 border border-white/20">
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button onClick={nextSlide} className="hidden md:flex absolute top-1/2 right-4 md:right-8 -translate-y-1/2 p-3 bg-black/20 hover:bg-white/10 backdrop-blur-md rounded-full text-white transition-all z-20 border border-white/20">
          <ChevronRight className="w-8 h-8" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 shadow-sm ${index === currentSlide ? "w-8 bg-green-500" : "w-2 bg-white/60 hover:bg-white"}`}
            />
          ))}
        </div>
      </section>

      {/* --- FEATURED PRODUCTS --- */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-teal-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Featured Products</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover our most loved organic soya products, crafted for health and taste.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16">
            <Link href="/products">
              <button className="px-8 py-3 bg-transparent border-2 border-green-800 dark:border-green-400 text-green-800 dark:text-green-400 font-bold hover:bg-green-800 hover:text-white transition-all rounded-full uppercase tracking-wider text-sm md:text-base">
                View All Products
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center">

            {/* Left Side: Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[350px] sm:h-[450px] lg:h-[600px] w-full"
            >
              {/* Main Image */}
              <div className="absolute top-0 left-0 w-[90%] md:w-[85%] h-[90%] md:h-[85%] rounded-2xl overflow-hidden shadow-2xl z-10">
                <div className="w-full h-full bg-lime-100 relative">
                  <Image
                    src="/Product2.png"
                    alt="About our farm"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw" // Optimization
                  />
                </div>
              </div>
              {/* Decorative Background Element */}
              <div className="absolute bottom-0 right-0 w-[70%] h-[70%] bg-lime-100 dark:bg-teal-800 rounded-2xl -z-0 translate-x-2 translate-y-2 md:translate-x-4 md:translate-y-4"></div>

              {/* Floating Badge - Responsive Positioning */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute bottom-4 right-4 md:bottom-10 md:right-10 bg-white dark:bg-teal-950 p-4 md:p-6 rounded-xl shadow-xl z-20 max-w-[150px] md:max-w-[200px]"
              >
                <p className="text-2xl md:text-4xl font-bold text-green-700 dark:text-lime-400 mb-1">10+</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium">Years of organic farming excellence</p>
              </motion.div>
            </motion.div>

            {/* Right Side: Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-green-700 dark:text-lime-400 font-bold uppercase tracking-wider mb-2 text-sm md:text-base">
                Our Story
              </h4>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
                Bringing Nature's Best to Your Table
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                We started with a simple mission: to provide families with food that is not only delicious but also honest and pure.
              </p>

              {/* Feature List */}
              <div className="space-y-4 md:space-y-6">
                {features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    className="flex items-start gap-4"
                  >
                    <div className="p-3 bg-green-50 dark:bg-teal-800/50 rounded-lg text-green-700 dark:text-lime-400 shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 dark:text-white text-base md:text-lg">{feature.title}</h5>
                      <p className="text-sm md:text-base text-gray-500 dark:text-gray-400">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 md:mt-10">
                <Link href="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 md:px-8 md:py-3 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white font-semibold rounded-full hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-colors text-sm md:text-base"
                  >
                    Read Full Story
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- TOFU FEATURES --- */}
      <section className="bg-[#009A4E] py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <Leaf className="absolute top-10 right-10 w-64 h-64 text-white rotate-12" />
          <Leaf className="absolute bottom-10 left-10 w-40 h-40 text-white -rotate-12" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10"
            >
              {tofuFeatures.map((feature, index) => (
                <motion.div key={index} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                  <h3 className="text-white text-lg font-bold uppercase mb-2 tracking-wide border-l-4 border-yellow-400 pl-3">{feature.title}</h3>
                  <p className="text-green-50 text-sm md:text-base leading-relaxed pl-4">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              // Initial state: chhota size (scale 0.5) aur -180 degree rotation
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}

              // Final state: original size aur rotation 0 par wapas aayega
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}

              // Animation smoothness: 0.8 second duration aur thoda spring effect
              transition={{ duration: 1.8, type: "spring", bounce: 0.4 }}

              viewport={{ once: true }}
              className="flex justify-center mt-8 lg:mt-0"
            >
              <div className="relative w-[380px] sm:w-[350px] md:w-[500px]">
                <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full"></div>
                <Image
                  src="/Product1.png"
                  alt="Tofu Packaging"
                  width={700}
                  height={800}
                  className="relative z-10 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-gray-300">
            {stats.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center px-4">
                <div className="text-4xl md:text-5xl font-extrabold text-green-600 mb-2">{item.value}</div>
                <div className="text-gray-900 font-bold uppercase tracking-wider mb-1">{item.title}</div>
                <div className="text-gray-500 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- VIDEO SECTION --- */}
      <section className="relative h-[400px] md:h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image src="/video.png" alt="Video Bg" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            className="flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setIsVideoOpen(true)}
              className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white hover:bg-green-600 hover:border-green-600 transition-all duration-300 group"
            >
              <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white ml-1 group-hover:scale-110 transition-transform" />
            </button>
            <p className="text-white mt-6 font-semibold tracking-wider text-lg uppercase text-center">Watch Our Process</p>
          </motion.div>
        </div>
        <AnimatePresence>
          {isVideoOpen && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setIsVideoOpen(false)}
            >
              <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                <button className="absolute top-4 right-4 text-white z-10 p-2 bg-black/50 rounded-full"><X size={24} /></button>
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/6EWtEvrDbUs?autoplay=1" title="Video" allow="autoplay; encrypted-media" allowFullScreen></iframe>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* --- NEW UPDATED TESTIMONIALS SLIDER --- */}
      <section className="py-16 md:py-24 bg-white dark:bg-teal-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              What Our Customers Say
            </h2>
            <div className="w-20 h-1 bg-green-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="relative">
            <button
              onClick={prevTesti}
              className="hidden md:block absolute top-1/2 -left-4 lg:-left-12 -translate-y-1/2 z-10 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg border border-gray-100 hover:bg-green-50 text-gray-600 hover:text-green-600 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextTesti}
              className="hidden md:block absolute top-1/2 -right-4 lg:-right-12 -translate-y-1/2 z-10 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg border border-gray-100 hover:bg-green-50 text-gray-600 hover:text-green-600 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="overflow-hidden py-4">
              <motion.div
                className="flex"
                animate={{ x: `-${testiIndex * (100 / itemsPerPage)}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ width: `${(testimonials.length / itemsPerPage) * 100}%` }}
              >
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="px-3"
                    style={{ width: `${100 / testimonials.length}%` }}
                  >
                    <div className="h-full bg-teal-50 dark:bg-teal-900/50 rounded-2xl p-8 border border-teal-100 dark:border-teal-800 relative group hover:shadow-xl transition-shadow duration-300">

                      <div className="absolute top-6 right-6 opacity-10">
                        <Quote className="w-12 h-12 text-teal-600 rotate-180" />
                      </div>

                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>

                      <p className="text-gray-700 dark:text-gray-300 mb-6 text-base leading-relaxed italic relative z-10">
                        "{testimonial.content}"
                      </p>

                      <div className="flex items-center gap-4 pt-4 border-t border-teal-200/50 dark:border-teal-700/50">

                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white text-lg">
                            {testimonial.name}
                          </p>
                          <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="flex justify-center gap-2 mt-8 md:hidden">
              {Array.from({ length: testimonials.length }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setTestiIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${idx === testiIndex ? "w-6 bg-green-500" : "bg-gray-300"}`}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* --- NEWSLETTER --- */}
      {/* <section className="py-12 md:py-20 bg-green-900 dark:bg-teal-950 text-lime-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lime-200 mb-8 text-base md:text-lg">Subscribe to our newsletter for exclusive offers and new arrivals</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 md:py-4 rounded-full bg-white/10 border border-lime-300/30 text-lime-300 placeholder-lime-200 focus:outline-none focus:ring-2 focus:ring-lime-400 text-sm md:text-base"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-3 md:py-4 bg-lime-400 text-green-900 rounded-full font-semibold hover:bg-lime-300 transition-colors text-sm md:text-base"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section> */}

    </div>
  );
}