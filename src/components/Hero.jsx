import React from 'react';
import { motion } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';

/**
 * Hero section with animated heading, decorative tree, and CTA.
 */
export default function Hero({ onGetStarted }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating orbs */}
        <motion.div
          className="absolute w-72 h-72 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
            top: '10%',
            left: '10%',
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)',
            bottom: '5%',
            right: '5%',
          }}
          animate={{
            x: [0, -25, 0],
            y: [0, 25, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            top: '40%',
            right: '20%',
          }}
          animate={{
            x: [0, 20, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Decorative tree SVG */}
      <motion.div
        className="absolute opacity-[0.06] pointer-events-none"
        style={{ top: '15%', right: '8%' }}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="300" height="350" viewBox="0 0 300 350" fill="none">
          {/* Root */}
          <circle cx="150" cy="40" r="25" fill="#8B5CF6" />
          {/* Level 1 */}
          <line x1="150" y1="65" x2="80" y2="120" stroke="#8B5CF6" strokeWidth="3" />
          <line x1="150" y1="65" x2="220" y2="120" stroke="#EC4899" strokeWidth="3" />
          <circle cx="80" cy="140" r="22" fill="#3B82F6" />
          <circle cx="220" cy="140" r="22" fill="#EC4899" />
          {/* Level 2 */}
          <line x1="80" y1="162" x2="45" y2="210" stroke="#3B82F6" strokeWidth="2" />
          <line x1="80" y1="162" x2="115" y2="210" stroke="#3B82F6" strokeWidth="2" />
          <line x1="220" y1="162" x2="185" y2="210" stroke="#EC4899" strokeWidth="2" />
          <line x1="220" y1="162" x2="255" y2="210" stroke="#EC4899" strokeWidth="2" />
          <circle cx="45" cy="230" r="18" fill="#10B981" />
          <circle cx="115" cy="230" r="18" fill="#F59E0B" />
          <circle cx="185" cy="230" r="18" fill="#8B5CF6" />
          <circle cx="255" cy="230" r="18" fill="#3B82F6" />
        </svg>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                     bg-white/40 backdrop-blur-sm border border-white/30
                     text-sm font-medium text-gray-600 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Interactive Learning Platform
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6"
        >
          <span className="gradient-text">Master Binary</span>
          <br />
          <span className="gradient-text">Search Trees</span>
          <br />
          <span className="text-gray-700 text-4xl sm:text-5xl lg:text-5xl font-bold">
            Visually
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Watch data organize itself, step by step. An interactive playground
          that transforms abstract concepts into intuitive visual experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={onGetStarted}
            className="btn-primary text-lg px-8 py-4 flex items-center gap-2"
          >
            <span>🌳</span> Start Exploring
          </button>
          <a
            href="#theory"
            className="btn-secondary text-lg px-8 py-4 flex items-center gap-2"
          >
            <span>📖</span> Learn the Theory
          </a>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-8 mt-14 text-sm text-gray-400"
        >
          {[
            { label: 'Interactive Visualizer', icon: '🎨' },
            { label: 'Step-by-Step Mode', icon: '👣' },
            { label: 'Challenges & Games', icon: '🎮' },
            { label: 'Theory & Concepts', icon: '📚' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-gray-400 cursor-pointer"
          onClick={onGetStarted}
        >
          <span className="text-xs font-medium uppercase tracking-wider">Scroll to explore</span>
          <HiChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
