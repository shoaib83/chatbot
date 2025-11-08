"use client";
import React from "react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-16 px-6">
      {/* Page Header */}
      <h1 className="text-4xl font-bold mb-8">Contact Page</h1>

      {/* Shoaib Hassan Section */}
      <div className="flex flex-col items-center mb-10">
        {/* 👇 yahan apni picture ka link lagana */}
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-700 mb-4">
          <img
            src="sob.jpg"
            alt="Shoaib Hassan"
            className="w-full h-50 object-cover"
          />
        </div>
        <h2 className="text-2xl font-semibold">Shoaib Hassan</h2>
      </div>

      {/* Contact Form */}
      <form className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-lg">
        <div className="mb-4">
          <label className="block mb-2 text-sm">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 text-sm">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 text-sm">Message</label>
          <textarea
            rows={4}
            placeholder="Write your message..."
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Send
        </button>
      </form>

      {/* Footer */}
      <p className="mt-10 text-gray-400 text-sm">
        © {new Date().getFullYear()} Shoaib Hassan | All Rights Reserved
      </p>
    </div>
  );
}
