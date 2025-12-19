"use client";

import { motion } from "framer-motion";
import { Leaf, Heart, Award, Users, Target, Sprout, CheckCircle, ArrowRight } from "lucide-react";

// Animation Variants (Reusable)
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const scaleOnHover = {
  hover: { scale: 1.05, transition: { duration: 0.3 } },
};

export default function AboutPage() {

   
  const values = [
    {
      icon: Leaf,
      title: "100% Natural",
      description: "We source only the finest natural ingredients for all our products.",
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-900/30",
    },
    {
      icon: Heart,
      title: "Quality First",
      description: "Every product is carefully selected to meet our high standards.",
      color: "text-red-500",
      bg: "bg-red-100 dark:bg-red-900/30",
    },
    {
      icon: Award,
      title: "Premium Selection",
      description: "Curated collection of premium food products and ingredients.",
      color: "text-yellow-600",
      bg: "bg-yellow-100 dark:bg-yellow-900/30",
    },
    {
      icon: Users,
      title: "Customer Focused",
      description: "Your satisfaction is our top priority in everything we do.",
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-900/30",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden font-sans selection:bg-lime-200 dark:selection:bg-lime-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Animated Background Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-lime-300/30 dark:bg-lime-900/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 -z-10"
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-teal-300/30 dark:bg-teal-900/20 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 -z-10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div variants={fadeIn} className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-lime-200 dark:border-lime-800 shadow-sm text-sm font-bold uppercase tracking-wider text-lime-700 dark:text-lime-400">
                <Sprout className="w-4 h-4" /> Our Journey
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-700 via-green-600 to-lime-600 dark:from-lime-200 dark:via-green-400 dark:to-teal-300">
              About Us
              </span>
              {/* <br />
              <span className="text-gray-800 dark:text-gray-100">With Purity.</span> */}
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed font-light mb-10"
            >
              Discover <span className="font-semibold text-teal-700 dark:text-teal-400">Tasty Foods Delights</span>. 
              We blend tradition with quality to bring you fresh, premium products that speak for themselves.
            </motion.p>

            {/* Scroll Indicator */}
            <motion.div variants={fadeIn} className="flex justify-center">
              <div className="w-1 h-12 bg-gradient-to-b from-lime-500 to-transparent rounded-full opacity-50" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- STORY SECTION --- */}
      <section className="py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Content: The Story */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="lg:col-span-7"
            >
              <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white">
                Our Story
              </motion.h2>
              <motion.div variants={fadeIn} className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                <p>
                  <span className="font-bold text-teal-700 dark:text-teal-400">Tasty Foods Delights</span> is a brand built on the foundation of purity, quality, and trust. We are dedicated to delivering wholesome food products that enrich the health and lifestyle of modern families.
                </p>
                <p>
                  At Tasty Foods Delights, we believe that true nourishment comes from clean, natural ingredients. Our journey began with a simple mission—to offer food that not only tastes great but also supports a healthier way of living. Over the years, this mission has transformed into a passion for crafting products that are nutritious, safe, and free from harmful chemicals.
                </p>
                <p>
                  From our premium protein-rich <span className="text-lime-700 dark:text-lime-400 font-medium">Soya Paneer and Soft Tofu</span> to our refreshing  and crunchy every item is carefully developed to meet the needs of health-conscious individuals.
                </p>
                <div className="pt-4 border-l-4 border-lime-500 pl-6 italic text-gray-500 dark:text-gray-400">
                  "We work meticulously at every stage, sourcing the finest raw materials to guarantee satisfaction and confidence in your kitchen."
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content: Mission & Vision Cards */}
            <motion.div 
              className="lg:col-span-5 space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {/* Mission Card */}
              <motion.div 
                variants={fadeIn}
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-teal-50 to-white dark:from-teal-900/40 dark:to-gray-800 border border-teal-100 dark:border-teal-800 shadow-xl"
              >
                <div className="w-14 h-14 bg-teal-100 dark:bg-teal-800 rounded-2xl flex items-center justify-center mb-6 text-teal-600 dark:text-teal-300">
                  <Target size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Our Mission</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  To offer food that tastes great and supports a healthier lifestyle. We craft products that are nutritious, safe, and free from harmful additives.
                </p>
              </motion.div>

              {/* Vision Card */}
              <motion.div 
                variants={fadeIn}
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-lime-50 to-white dark:from-lime-900/40 dark:to-gray-800 border border-lime-100 dark:border-lime-800 shadow-xl"
              >
                <div className="w-14 h-14 bg-lime-100 dark:bg-lime-800 rounded-2xl flex items-center justify-center mb-6 text-lime-600 dark:text-lime-300">
                  <Heart size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Our Vision</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  To become a leading FMCG name by offering products that uphold purity. We aim to inspire healthier habits in every home.
                </p>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- VALUES SECTION --- */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Choose Us?
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-lime-400 to-teal-500 mx-auto rounded-full" />
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={fadeIn}
                  whileHover="hover"
                  className="group relative bg-white dark:bg-gray-800 rounded-[2rem] p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden"
                >
                  {/* Hover Gradient Overlay */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-br from-lime-50 to-teal-50 dark:from-lime-900/20 dark:to-teal-900/20 transition-opacity duration-300"
                  />
                  
                  <div className="relative z-10">
                    <motion.div 
                      variants={scaleOnHover}
                      className={`w-16 h-16 ${value.bg} ${value.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform`}
                    >
                      <Icon className="w-8 h-8" />
                    </motion.div>
                    
                    <h3 className="text-xl font-bold mb-3 text-center text-gray-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-lime-400 transition-colors">
                      {value.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-center text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* --- CTA / FOOTER DECORATION --- */}
      <section className="py-20 text-center">
         <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex flex-col items-center"
         >
           <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
           <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
             Certified Purity
           </h3>
         </motion.div>
      </section>

    </div>
  );
}