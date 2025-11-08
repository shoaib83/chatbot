"use client";
import React from "react";
import { motion } from "framer-motion";

export default function ResearchesPage(): React.ReactElement {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-6 py-16">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-6xl font-extrabold text-center mb-6"
      >
         🤖Research on Artificial Intelligence in Best Countries 🤖
      </motion.h1>

      {/* AI Introduction */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center text-gray-200 text-lg leading-relaxed mb-12"
      >
        Artificial Intelligence is transforming the world by enabling machines to learn, reason, and make decisions like humans.
        From automation to healthcare, AI is redefining industries and unlocking new opportunities for innovation and growth.
        Many countries are now focusing on AI research to strengthen their technology-driven economies and lead the future of intelligence.
      </motion.p>

      {/* Pakistan Section */}
      <section className="max-w-6xl mx-auto mb-14">
        <h2 className="text-3xl font-bold mb-4 text-center"> 🤖Research on Artificial Intelligence in Pakistan 🤖</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <img
            src="pak1.png"
            alt="AI Research in Pakistan 1"
            className="w-full h-72 object-cover rounded-2xl shadow-lg border border-white/10"
          />
          <img
            src="pak2.png"
            alt="AI Research in Pakistan 2"
            className="w-full h-72 object-cover rounded-2xl shadow-lg border border-white/10"
          />
        </div>
      </section>

      {/* America Section */}
      <section className="max-w-6xl mx-auto mb-14">
        <h2 className="text-3xl font-bold mb-4 text-center"> 🤖Research on Artificial Intelligence in America 🤖</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <img
            src="ame1.png"
            alt="AI Research in America 1"
            className="w-full h-72 object-cover rounded-2xl shadow-lg border border-white/10"
          />
          <img
            src="ame2.png"
            alt="AI Research in America 2"
            className="w-full h-72 object-cover rounded-2xl shadow-lg border border-white/10"
          />
        </div>
      </section>

      {/* USA Section */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-4 text-center"> 🤖Research on Artificial Intelligence in USA 🤖</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <img
            src="china1.png"
            alt="AI Research in USA 1"
            className="w-full h-72 object-cover rounded-2xl shadow-lg border border-white/10"
          />
          <img
            src="china2.png"
            alt="AI Research in USA 2"
            className="w-full h-72 object-cover rounded-2xl shadow-lg border border-white/10"
          />
        </div>
      </section>

      {/* Agents and Chatbots Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center bg-white/10 rounded-2xl p-8 shadow-lg border border-white/10"
      >
        <h3 className="text-2xl font-bold mb-4">👹Agents and Chatbots👹</h3>
        <p className="font-semibold text-lg text-gray-100 leading-relaxed">
          • Agents are intelligent systems that can analyze data and perform automated actions using AI.<br />
          • Chatbots interact with users through conversation and natural language understanding.<br />
          • Together, they represent the future of digital communication and smart automation.<br />
          • These technologies make everyday tasks faster, easier, and more personalized.
        </p>
      </motion.div>
    </main>
  );
}
