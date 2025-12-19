"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart, Plus, Minus } from "lucide-react";
import { Product } from "@/lib/data";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, removeFromCart, cartItems } = useCart();

  // Helper: Check quantity
  const getItemQuantity = (id: string | number) => {
    const item = (cartItems || []).find((item: any) => item.id === id);
    return item ? item.quantity : 0;
  };

  const quantity = getItemQuantity(product.id);

  // Handlers
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleRemoveFromCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (removeFromCart) {
      removeFromCart(product.id);
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="block h-full">
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group h-full flex flex-col relative"
      >
        {/* Image Section */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {product.originalPrice && (
            <div className="absolute top-4 left-4 bg-lime-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
              Sale
            </div>
          )}

          {/* Badge on Image (Optional: You can keep or remove this since counter is below) */}
          {quantity > 0 && (
            <div className="absolute top-4 right-4 bg-teal-700 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shadow-lg z-10 animate-in zoom-in">
              {quantity}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300 dark:text-gray-600"
                }`}
              />
            ))}
            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
              ({product.reviews})
            </span>
          </div>

          <div className="mt-auto flex items-center justify-between gap-2">
            
            {/* Price Section (Visible only when quantity is 0 to save space, or keep always visible based on preference) */}
            {quantity === 0 && (
               <div className="flex flex-col">
               <span className="text-xl font-bold text-gray-900 dark:text-white">
                 ₹{product.price}
               </span>
               {product.originalPrice && (
                 <span className="text-xs text-gray-500 line-through">
                   ₹{product.originalPrice}
                 </span>
               )}
             </div>
            )}

            {/* --- Updated Quantity Controls --- */}
            <div onClick={(e) => e.preventDefault()} className={quantity > 0 ? "w-full" : ""}> 
              <AnimatePresence mode="wait">
                {quantity === 0 ? (
                  // State 1: Add Button
                  <motion.button
                    key="add-btn"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCart}
                    className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 hover:bg-teal-600 hover:text-white text-gray-900 dark:text-white px-4 py-2 rounded-full font-medium transition-colors text-sm ml-auto"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add
                  </motion.button>
                ) : (
                  // State 2: Custom Design Matching the Image
                  // "Quantity: [ - 5 + ]"
                  <motion.div
                    key="controls"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between w-full"
                  >
                    {/* Label */}
                    <span className="text-sm font-bold text-teal-900 dark:text-teal-400">
                        Quantity:
                    </span>

                    {/* Pill Container for Controls */}
                    <div className="bg-white dark:bg-gray-700 rounded-full shadow-sm border border-gray-200 dark:border-gray-600 px-1 py-1 flex items-center gap-4">
                        
                        {/* Minus Button */}
                        <motion.button
                            whileTap={{ scale: 0.8 }}
                            onClick={handleRemoveFromCart}
                            className="w-8 h-8 flex items-center justify-center text-teal-800 dark:text-teal-300 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-full transition-colors"
                        >
                            <Minus className="w-4 h-4" />
                        </motion.button>

                        {/* Number */}
                        <span className="font-bold text-teal-900 dark:text-white text-md min-w-[12px] text-center">
                            {quantity}
                        </span>

                        {/* Plus Button */}
                        <motion.button
                            whileTap={{ scale: 0.8 }}
                            onClick={handleAddToCart}
                            className="w-8 h-8 flex items-center justify-center text-teal-800 dark:text-teal-300 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-full transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                        </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* ------------------------------- */}

          </div>
        </div>
      </motion.div>
    </Link>
  );
}