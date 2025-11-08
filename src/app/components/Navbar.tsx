"use client";

import Link from "next/link";
import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-900 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Logo / Title */}
        <div className="text-2xl font-bold tracking-wide">Shoaib AI Project</div>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-sm font-medium">
          <Link href="/" className="hover:text-blue-400 transition">Home</Link>
          <Link href="/about" className="hover:text-blue-400 transition">About</Link>
          <Link href="/researches" className="hover:text-blue-400 transition">Researches</Link>
          <Link href="/company" className="hover:text-blue-400 transition">company</Link>
          <Link href="/contact" className="hover:text-blue-400 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
