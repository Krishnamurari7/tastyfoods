"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";

// Note: Ensure you have your BlogPost type definition correctly imported
import { BlogPost } from "@/lib/blogData";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col h-full bg-white dark:bg-[#0f2e15] border border-green-100 dark:border-green-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-green-900/10 dark:hover:shadow-lime-900/20 transition-all duration-300"
    >
      {/* Image Section */}
      <Link href={`/blog/${post.slug}`} className="block relative h-64 overflow-hidden">
        <div className="flex justify-center items-center py-4">
          <Image
            src={post.image}
            alt={post.title}
            width={250}
            height={250}
            className="object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-in-out"
          />
        </div>

        {/* Category Badge - Lime & Green */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-green-900/90 dark:bg-lime-400/90 text-lime-300 dark:text-green-900 text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-sm shadow-sm">
            {post.category}
          </span>
        </div>

        {/* Overlay gradient for text readability if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      {/* Content Section */}
      <div className="flex flex-col flex-grow p-6">

        {/* Meta Data */}
        <div className="flex items-center gap-4 text-xs font-medium text-green-600 dark:text-lime-200/70 mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTime} min read</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/blog/${post.slug}`} className="block mb-3">
          <h2 className="text-xl font-bold text-green-950 dark:text-lime-50 line-clamp-2 group-hover:text-green-600 dark:group-hover:text-lime-400 transition-colors duration-200">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 text-sm flex-grow leading-relaxed">
          {post.excerpt}
        </p>

        {/* Footer: Author & Action */}
        <div className="flex items-center justify-between pt-4 border-t border-green-100 dark:border-green-800/50 mt-auto">

          {/* Author */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-green-200 dark:border-green-700">
              <Image
                src={post.authorAvatar}
                alt={post.author}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-sm text-green-800 dark:text-lime-100/80 font-medium">
              {post.author}
            </span>
          </div>

          {/* Read More Link */}
          <Link
            href={`/blog/${post.slug}`}
            className="text-green-700 dark:text-lime-400 text-sm font-bold flex items-center gap-1 group/btn"
          >
            Read More
            <motion.span
              className="inline-block"
              initial={{ x: 0 }}
              whileHover={{ x: 3 }}
            >
              →
            </motion.span>
          </Link>
        </div>

        {/* Tags Section (Optional - kept if you need it) */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-lime-100 dark:bg-green-900/50 text-green-800 dark:text-lime-200 text-[10px] font-semibold rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}