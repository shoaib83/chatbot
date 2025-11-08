"use client";
import React from "react";
import { motion } from "framer-motion";

export default function AboutPage(): React.ReactElement {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-800 text-white px-6 py-16">
      {/* Title Section */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold mb-6 text-center"
      >
        AI CHATBOT DEVELOPER -
        " 🧐🧐Shoaib is Expert in Artificial Intelligence 🧐🧐"
      </motion.h1>

      {/* Description Section */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-2xl text-center text-gray-200 leading-relaxed text-lg"
      >
        Shoaib has deep expertise in Artificial Intelligence, Machine Learning, and modern automation systems.  
        His focus is on developing smart AI chatbots, intelligent web tools, and advanced automation systems.  
        He works on both research and practical applications of AI for real-world use.  
        His passion lies in using AI to solve complex challenges and improve technology for everyone.
      </motion.p>

      {/* Profile Picture Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-10 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl w-48 h-48"
      >
        {/* 👉 Replace this image src with your real photo */}
        <img
          src="sob.jpg"
          alt="Shoaib profile placeholder"
          className="w-200 h-70 object-cover"
        />
      </motion.div>

      {/* Optional footer */}
      <p className="mt-6 text-sm text-gray-400">© {new Date().getFullYear()} Shoaib | AI Enthusiast</p>
    </main>
  );
}
