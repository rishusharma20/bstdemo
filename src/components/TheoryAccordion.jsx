import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';

const TOPICS = [
  {
    title: 'What is a Binary Search Tree?',
    icon: '🌳',
    content: `Think of a BST like a well-organized filing cabinet. Imagine you have a phone book:\n\n• Every entry has a name (the value)\n• Names on the LEFT are alphabetically BEFORE the current entry\n• Names on the RIGHT are alphabetically AFTER the current entry\n\nThis simple rule applies to EVERY single entry. A BST works exactly the same way but with numbers. The result? Lightning-fast searching.`,
    highlight: 'A BST is a tree where left children are always smaller and right children are always larger than their parent.',
  },
  {
    title: 'The Golden Rules',
    icon: '📏',
    content: 'Every BST follows three unbreakable rules:',
    rules: [
      { text: 'Left child is ALWAYS smaller than its parent', icon: '⬅️', color: 'text-blue-500' },
      { text: 'Right child is ALWAYS larger than its parent', icon: '➡️', color: 'text-pink-500' },
      { text: 'These rules apply to EVERY node, not just the root', icon: '🔁', color: 'text-purple-500' },
    ],
    highlight: "If any node violates these rules, it's not a valid BST!",
  },
  {
    title: 'How Insertion Works',
    icon: '➕',
    content: `Inserting a new value follows a simple process:\n\n1. Start at the root node\n2. Compare the new value with the current node\n3. If smaller → go LEFT. If larger → go RIGHT\n4. Repeat until you find an empty spot\n5. Place the new value there!\n\nIt's like finding a seat in a theater — keep moving until you find an empty spot.`,
    highlight: 'Each insertion requires at most H comparisons, where H is the height of the tree.',
  },
  {
    title: 'Search Efficiency',
    icon: '🔍',
    content: 'The magic of BSTs is in searching. Each comparison eliminates roughly HALF of the remaining nodes:',
    comparison: [
      { type: 'Unsorted Array', time: 'O(n)', desc: 'Check every element', visual: '😰' },
      { type: 'Sorted Array', time: 'O(log n)', desc: 'Binary search', visual: '😊' },
      { type: 'BST (balanced)', time: 'O(log n)', desc: 'Tree traversal', visual: '🚀' },
      { type: 'BST (worst)', time: 'O(n)', desc: 'Degenerate tree', visual: '😬' },
    ],
    highlight: 'A balanced BST with 1 million nodes needs only ~20 comparisons to find any value!',
  },
  {
    title: 'Traversal Types & Use Cases',
    icon: '🗺️',
    content: 'Three main ways to walk through a BST:',
    traversals: [
      { name: 'In-Order (Left → Root → Right)', use: 'Produces sorted output. Used for sorted data retrieval.', color: 'text-blue-600' },
      { name: 'Pre-Order (Root → Left → Right)', use: 'Copies tree structure. Used for serialization.', color: 'text-purple-600' },
      { name: 'Post-Order (Left → Right → Root)', use: 'Processes children first. Used for deletion & cleanup.', color: 'text-pink-600' },
    ],
    highlight: 'In-order traversal of a BST always gives values in sorted order!',
  },
  {
    title: 'Real-World Applications',
    icon: '🌍',
    content: "BSTs aren't just academic — they power real systems:",
    applications: [
      { name: 'Database Indexing', icon: '🗄️', desc: 'B-trees power MySQL & PostgreSQL' },
      { name: 'File Systems', icon: '📁', desc: 'Tree-based directory organization' },
      { name: 'Autocomplete', icon: '🔤', desc: 'Tries power search suggestions' },
      { name: 'Game Dev', icon: '🎮', desc: 'BSP trees for 3D rendering' },
      { name: 'Networking', icon: '🌐', desc: 'Routing tables use trees' },
      { name: 'Compilers', icon: '⚙️', desc: 'ASTs parse your code' },
    ],
    highlight: 'Every database query you run uses a tree structure behind the scenes!',
  },
];

export default function TheoryAccordion() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="theory" className="section-container">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text-alt mb-3">Theory & Concepts</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Understanding the "why" behind BSTs. Click any topic to expand.</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {TOPICS.map((topic, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="glass-card-strong overflow-hidden">
              <button onClick={() => toggle(index)} className="w-full flex items-center justify-between p-5 text-left hover:bg-white/20 transition-colors duration-200" aria-expanded={openIndex === index}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{topic.icon}</span>
                  <span className="font-bold text-gray-700 text-lg">{topic.title}</span>
                </div>
                <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <HiChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="px-5 pb-5 border-t border-white/20 pt-4">
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line mb-4">{topic.content}</p>

                      {topic.rules && (
                        <div className="space-y-3 mb-4">
                          {topic.rules.map((rule, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/30">
                              <span className="text-xl flex-shrink-0">{rule.icon}</span>
                              <span className={`font-medium ${rule.color}`}>{rule.text}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {topic.comparison && (
                        <div className="overflow-x-auto mb-4">
                          <table className="w-full text-sm">
                            <thead><tr className="border-b border-white/20">
                              <th className="text-left py-2 text-gray-500 font-medium">Structure</th>
                              <th className="text-left py-2 text-gray-500 font-medium">Time</th>
                              <th className="text-left py-2 text-gray-500 font-medium">Notes</th>
                              <th className="text-center py-2"></th>
                            </tr></thead>
                            <tbody>
                              {topic.comparison.map((row, i) => (
                                <tr key={i} className="border-b border-white/10">
                                  <td className="py-2 font-medium text-gray-700">{row.type}</td>
                                  <td className="py-2 font-mono text-primary-600">{row.time}</td>
                                  <td className="py-2 text-gray-500">{row.desc}</td>
                                  <td className="py-2 text-center text-xl">{row.visual}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {topic.traversals && (
                        <div className="space-y-3 mb-4">
                          {topic.traversals.map((t, i) => (
                            <div key={i} className="p-3 rounded-xl bg-white/30">
                              <span className={`font-bold ${t.color}`}>{t.name}</span>
                              <p className="text-gray-500 text-sm mt-1">{t.use}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {topic.applications && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                          {topic.applications.map((app, i) => (
                            <div key={i} className="p-3 rounded-xl bg-white/30 text-center">
                              <div className="text-2xl mb-1">{app.icon}</div>
                              <div className="text-sm font-bold text-gray-700">{app.name}</div>
                              <div className="text-xs text-gray-400 mt-1">{app.desc}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {topic.highlight && (
                        <div className="p-4 rounded-xl bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-100">
                          <p className="text-sm font-medium text-primary-700">💡 {topic.highlight}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
