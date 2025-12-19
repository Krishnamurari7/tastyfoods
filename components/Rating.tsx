"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

// --- Sample Testimonial Data ---
const testimonials = [
  {
    id: 1,
    name: "Shradhya Chakraborty",
    title: "Interior Designer",
    product: "Tofu Soft & Creamy",
    quote: "As an interior designer, I value quality and authenticity. Tasty Foods Delights' tofu not only meets but exceeds my expectations. Its creamy texture and fresh taste make it a versatile ingredient in my kitchen. I highly recommend it to anyone seeking wholesome, plant-based options.",
    imageSrc: "/user-1.jpg", // Replace with actual image path
  },
  {
    id: 2,
    name: "Rahul Sharma",
    title: "Fitness Coach",
    product: "Paneer",
    quote: "Being a fitness coach, I am always on the lookout for high-protein foods. Tasty Foods Delights' paneer is a game-changer. It's fresh, rich in protein, and perfect for my dietary needs. The quality is unmatched, and I appreciate their commitment to organic farming. This paneer has become a staple in my meals.",
    imageSrc: "/user-2.jpg", // Replace with actual image path
  },
  {
    id: 3,
    name: "Priya Patel",
    title: "Nutritionist",
    product: "Protein-Rich Paneer",
    quote: "As a nutritionist, I recommend Tasty Foods Delights' protein-rich paneer to all my clients. It's not only delicious but also packed with essential nutrients. The freshness and quality are evident in every bite. This paneer is an excellent source of protein for those following a plant-based diet, and I couldn't be happier with my choice.",
    imageSrc: "/user-3.jpg", // Replace with actual image path
  },
];

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // --- Animation Variants ---
  const variants = {
    enter: { opacity: 0, y: 20, scale: 0.95 },
    center: { zIndex: 1, opacity: 1, y: 0, scale: 1 },
    exit: { zIndex: 0, opacity: 0, y: -20, scale: 0.95 },
  };

  return (
    <section 
      className="relative w-full py-20 md:py-28 overflow-hidden bg-green-50 flex items-center justify-center"
      style={{
        backgroundImage: "url('/download.webp')", // Ensure this image exists
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'multiply'
      }}
    >
      {/* Optional Overlay for better text readability if background is too busy */}
      <div className="absolute inset-0 bg-[#052e16]/10 mix-blend-overlay"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        
        {/* --- Section Header --- */}
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-[#052e16] mb-8 tracking-wide font-serif"
        >
          Customers Love
        </motion.h2>

        {/* --- Main Logo (Replacing the small leaf icon) --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-10 flex justify-center"
        >
            {/* Replace with your logo path */}
            <Image 
                src="/logo.webp" 
                alt="Tasty Foods Delights" 
                width={180} 
                height={90} 
                className="h-auto w-40 md:w-48 object-contain drop-shadow-sm"
            />
        </motion.div>

        {/* --- Carousel Content Block --- */}
        <div className="relative min-h-[400px] flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              {/* User Image with Quote Badge */}
              <div className="relative mb-6">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-[#84cc16]/30 overflow-hidden shadow-lg relative z-10">
                  {/* Placeholder image if source is missing */}
                  <Image 
                    src={testimonials[activeIndex].imageSrc} 
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                    onError={(e) => {
                        // e.target.src = "https://via.placeholder.com/150?text=User"; // Fallback
                    }}
                  />
                </div>
                {/* Yellow Quote Icon Badge */}
                <div className="absolute -top-1 -right-1 bg-yellow-400 text-[#052e16] p-1.5 rounded-full z-20 shadow-sm border-2 border-white">
                  <Quote fill="currentColor" className="w-4 h-4 transform scale-x-[-1]" />
                </div>
              </div>

              {/* Product Title */}
              <h3 className="text-2xl md:text-3xl font-bold text-[#84cc16] mb-6 font-serif drop-shadow-sm">
                {testimonials[activeIndex].product}
              </h3>

              {/* Quote Text */}
              <p className="text-[#052e16] text-base md:text-lg leading-relaxed max-w-2xl italic mb-8 opacity-90 font-medium">
                "{testimonials[activeIndex].quote}"
              </p>

              {/* User Name & Title */}
              <div>
                <h4 className="text-lg font-bold text-[#052e16] tracking-wider">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-[#14532d] text-sm font-medium">
                  {testimonials[activeIndex].title}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --- Pagination Dots --- */}
        <div className="flex justify-center items-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`rounded-full transition-all duration-300 border-2 border-[#052e16] ${
                activeIndex === index
                  ? "w-4 h-4 bg-[#84cc16] border-[#84cc16] scale-110"
                  : "w-3 h-3 bg-transparent hover:bg-[#84cc16]/50"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialSection;