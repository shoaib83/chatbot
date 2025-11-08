"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AIChatbotPage(): React.ReactElement {
  const themes = [
    "from-purple-700 via-pink-600 to-red-500",
    "from-blue-700 via-cyan-500 to-emerald-400",
    "from-yellow-400 via-orange-400 to-rose-500",
    "from-slate-800 via-gray-700 to-indigo-700",
    "from-green-600 via-lime-400 to-emerald-300",
  ];

  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setThemeIndex((i) => (i + 1) % themes.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const templates = [
    "Explain complex topics simply",
    "Translate and proofread",
    "Write professional emails",
    "Brainstorm product names",
    "Summarize long articles",
    "Create lesson plans",
    "Debug code snippets",
    "Design onboarding flow",
    "Write a cover letter",
    "Create social media posts",
  ];

  const ModelLogo = ({ name }: { name: string }) => (
    <div className="flex flex-col items-center text-xs">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="white" fillOpacity="0.06" />
        <path d="M6 12h12M12 6v12" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="mt-2 text-gray-200">{name}</span>
    </div>
  );

  const LangLogo = ({ name }: { name: string }) => (
    <div className="flex flex-col items-center text-xs">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="white" fillOpacity="0.06" />
        <path d="M8 12h8" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="mt-1 text-gray-200">{name}</span>
    </div>
  );

  return (
    <div
      className={`min-h-screen text-white bg-gradient-to-br ${themes[themeIndex]} transition-all duration-1000 ease-in-out`}
    >
      {/* Navbar */}
      <header className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-4xl font-extrabold tracking-tight leading-none">AI Chatbot</div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-200/80">
            <span className="px-2 py-1 rounded-md bg-white/6">Beta</span>
            <span>— build, test, iterate</span>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          <button className="px-3 py-2 rounded-md bg-white/8 hover:bg-red/120">Search</button>
          <button className="px-3 py-2 rounded-md bg-white/8 hover:bg-yellow/120">Chat</button>
          <button className="px-3 py-2 rounded-md bg-white/8 hover:bg-blue/120">Exchange</button>
          <button className="px-3 py-2 rounded-md bg-white/8 hover:bg-orange/120">Docs</button>
          <button className="px-3 py-2 rounded-md bg-amber-400 text-slate-900 font-medium">Sign In</button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pb-12">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            {/* Intro Section */}
            <div className="rounded-2xl p-8 bg-white/6 backdrop-blur-sm shadow-lg">
              <h1 className="text-6xl sm:text-7xl font-black leading-tight">AI Chatbot</h1>
              <p className="mt-4 text-gray-200/90 max-w-2xl">
                🚔A modern, fast, and friendly interface to experiment with agents, assistants, and conversational AI.🚔
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {templates.map((t) => (
                  <div key={t} className="p-4 rounded-lg bg-white/4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold">{t}</div>
                        <div className="mt-1 text-xs text-gray-200/80">
                            🤖Use this template to quickly instruct the assistant  
                        </div>
                      </div>
                      <button className="px-2 py-1 rounded-md bg-white/8 text-xs">Use</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 🧠 Research on AI in Pakistan */}
            <div className="mt-8 rounded-2xl bg-white/4 p-6 shadow-inner">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold">    🚩🚩Research on Artificial Intelligence in Pakistan🚩🚩</h3>
                  <p className="mt-2 text-gray-100/85">
                    Pakistan’s AI ecosystem is rapidly evolving with universities, startups, and government
                    collaborations exploring AI for health, agriculture, and fintech.
                  </p> 
                </div>

                {/* Pakistan AI robot image */}
                <div className="w-560 relative">
                  <div className="rounded-xl overflow-hidden border border-white/6 shadow-lg">
                    <img
                      src="pak1.png"
                      alt="AI Research in Pakistan Robot"
                      className="w-full h-100 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 🤖 Research on Robots in China */}
            <div className="mt-8 rounded-2xl bg-white/4 p-6 shadow-inner">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold">🚩🚩Research on Robots in China🚩🚩</h3>
                  <p className="mt-2 text-gray-100/85">
                    China is leading global robotics research through AI-driven automation, humanoid design, and
                    industrial innovation. Universities and tech hubs are pushing breakthroughs in robotics for
                    healthcare, logistics, and manufacturing sectors.
                  </p>

                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-200/80">
                    <li>• Advanced humanoid robotics</li>
                    <li>• Industrial automation</li>
                    <li>• AI + robotics collaboration</li>
                    <li>• Robotics ethics and innovation</li>
                  </ul>
                </div>

                {/* China Robots image */}
                <div className="w-560 relative">
                  <div className="rounded-xl overflow-hidden border border-white/6 shadow-lg">
                    <img
                      src="china2.png"
                      alt="Robotics Research in China"
                      className="w-full h-100 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Agents Section */}
            <div className="mt-6 rounded-xl bg-white/6 p-5">
              <h4 className="text-lg font-semibold">Agents and Chatbots</h4>
              <p className="mt-2 text-gray-200/90 text-sm">
                Agents extend chatbots by connecting the conversational layer to tools like databases, APIs, or search
                systems, allowing automated workflows and intelligent orchestration.
              </p>
            </div>
          </motion.div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <motion.div
              initial={{ opacity: 10, y: 120 }}
              animate={{ opacity: 10, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-white/6 p-5"
            >
              <h5 className="text-sm font-semibold">Popular AI Models</h5>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <ModelLogo name="Copilot" />
                <ModelLogo name="Meta AI" />
                <ModelLogo name="ChatGPT" />
                <ModelLogo name="Gemini" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl bg-white/6 p-10"
            >
              <h5 className="text-sm font-semibold">Languages & Frameworks</h5>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <LangLogo name="TypeScript" />
                <LangLogo name="JavaScript" />
                <LangLogo name="CSS" />
                <LangLogo name="HTML" />
                <LangLogo name="React" />
              </div>
            </motion.div>
          </aside>
        </section>

        {/* Footer */}
        <footer className="mt-10 py-8 text-sm text-gray-200/80">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              © {new Date().getFullYear()} AI Chatbot. Built with curiosity.
            </div>
            <div className="flex gap-4 items-center">
              <a className="underline">Privacy</a>
              <a className="underline">Terms</a>
              <a className="underline">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
