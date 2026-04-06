import React from 'react';
import { motion } from 'motion/react';
import { Shield, Bug, Zap, Target, Code, Search } from 'lucide-react';

export const About: React.FC = () => {
  const sections = [
    {
      icon: Target,
      title: "The Purpose",
      desc: "QA Shop is a dedicated sandbox designed for software testers, automation engineers, and quality enthusiasts. It provides a realistic e-commerce environment where breaking things is not just allowed—it's encouraged."
    },
    {
      icon: Bug,
      title: "Intentional Vulnerabilities",
      desc: "We've carefully embedded real-world bugs and edge cases across the application. From logic flaws in the cart to authentication bypasses, your mission is to find, document, and automate them."
    },
    {
      icon: Code,
      title: "Automation Ready",
      desc: "Built with stable selectors and predictable flows, this app is perfect for practicing Selenium, Playwright, or Cypress scripts. Test your frameworks against a dynamic, modern UI."
    }
  ];

  const practiceAreas = [
    "Manual Exploratory Testing",
    "UI/UX Consistency Checks",
    "Authentication & Session Security",
    "E-Commerce Logic (Cart/Checkout)",
    "API Testing (Simulated)",
    "Performance & Stress Testing"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl font-bold text-white mb-6">About <span className="text-blue-500">QA Shop</span></h1>
        <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
          The ultimate training ground for the next generation of Quality Assurance professionals.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
        {sections.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white/5 rounded-[2rem] border border-white/10 hover:border-blue-500/50 transition-all group"
          >
            <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <s.icon className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{s.title}</h3>
            <p className="text-gray-400 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white/5 rounded-[3rem] p-12 border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Search className="w-8 h-8 text-blue-500" /> How to Practice
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {practiceAreas.map((area, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span className="text-gray-300 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
            <div className="relative p-8 bg-[#1a1a1a] rounded-3xl border border-white/10 shadow-2xl">
              <h4 className="text-xl font-bold text-white mb-4">Pro Tip for Testers</h4>
              <p className="text-gray-400 leading-relaxed italic">
                "Don't just look for what's broken. Look for what's missing. 
                A perfect UI can hide a flawed logic. Check the cart totals, 
                refresh the page, and try to bypass the login. The bugs are there—waiting for you."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
