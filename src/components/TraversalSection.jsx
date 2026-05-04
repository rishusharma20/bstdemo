import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiClipboardCopy, HiCheck } from 'react-icons/hi';

const TRAVERSALS = [
  {
    type: 'inorder',
    label: 'In-Order',
    description: 'Left → Root → Right',
    result: 'Produces sorted sequence',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
    icon: '🔄',
  },
  {
    type: 'preorder',
    label: 'Pre-Order',
    description: 'Root → Left → Right',
    result: 'Useful for tree copying',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600',
    icon: '⬇️',
  },
  {
    type: 'postorder',
    label: 'Post-Order',
    description: 'Left → Right → Root',
    result: 'Useful for deletion',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600',
    icon: '⬆️',
  },
];

/**
 * Traversal visualizer with animated output display.
 */
export default function TraversalSection({ onTraversal, traversalOutput, hasTree }) {
  const [activeType, setActiveType] = useState(null);
  const [displayOutput, setDisplayOutput] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTraversal = useCallback(
    (type) => {
      if (!hasTree || isAnimating) return;

      setActiveType(type);
      setDisplayOutput([]);
      setIsAnimating(true);

      const result = onTraversal(type);
      const values = result.result;

      // Animate values appearing one by one
      values.forEach((val, index) => {
        setTimeout(() => {
          setDisplayOutput((prev) => [...prev, val]);
          if (index === values.length - 1) {
            setIsAnimating(false);
          }
        }, (index + 1) * 300);
      });

      if (values.length === 0) {
        setIsAnimating(false);
      }
    },
    [hasTree, isAnimating, onTraversal]
  );

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(`[${displayOutput.join(', ')}]`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [displayOutput]);

  return (
    <section id="traversals" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text-alt mb-3">
            Traversal Visualizer
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Watch how different traversal algorithms visit nodes in different orders.
            Each produces a unique sequence from the same tree.
          </p>
        </div>

        {/* Traversal buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
          {TRAVERSALS.map((t) => (
            <motion.button
              key={t.type}
              onClick={() => handleTraversal(t.type)}
              disabled={!hasTree || isAnimating}
              whileHover={{ scale: hasTree ? 1.03 : 1 }}
              whileTap={{ scale: 0.97 }}
              className={`glass-card-strong p-5 text-left transition-all duration-300
                ${activeType === t.type ? 'ring-2 ring-primary-400 shadow-glow-purple' : ''}
                ${!hasTree ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{t.icon}</span>
                <span className="font-bold text-gray-700">{t.label}</span>
              </div>
              <p className={`text-sm font-medium ${t.textColor} mb-1`}>{t.description}</p>
              <p className="text-xs text-gray-400">{t.result}</p>
            </motion.button>
          ))}
        </div>

        {/* Output display */}
        <AnimatePresence mode="wait">
          {activeType && (
            <motion.div
              key={activeType}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card-strong p-6 max-w-2xl mx-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-700">
                  {TRAVERSALS.find((t) => t.type === activeType)?.label} Result
                </h3>
                {displayOutput.length > 0 && (
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-500
                               transition-colors duration-200"
                    aria-label="Copy traversal result"
                  >
                    {copied ? (
                      <>
                        <HiCheck className="w-4 h-4 text-green-500" />
                        <span className="text-green-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <HiClipboardCopy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2 min-h-[48px] items-center">
                <span className="text-gray-400 font-mono text-lg">[</span>
                <AnimatePresence>
                  {displayOutput.map((val, i) => (
                    <motion.span
                      key={`${activeType}-${i}-${val}`}
                      initial={{ opacity: 0, scale: 0.5, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className={`inline-flex items-center justify-center
                        w-10 h-10 rounded-xl text-white font-bold text-sm
                        bg-gradient-to-r ${
                          TRAVERSALS.find((t) => t.type === activeType)?.color
                        }
                        shadow-md`}
                    >
                      {val}
                    </motion.span>
                  ))}
                </AnimatePresence>
                {isAnimating && (
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="text-gray-400 font-mono text-lg"
                  >
                    ...
                  </motion.span>
                )}
                <span className="text-gray-400 font-mono text-lg">]</span>
              </div>

              {!isAnimating && displayOutput.length > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-gray-400 mt-3"
                >
                  {activeType === 'inorder'
                    ? '✨ Notice: The result is sorted in ascending order!'
                    : activeType === 'preorder'
                    ? '✨ Pre-order visits the root first, then left and right subtrees.'
                    : '✨ Post-order visits children before parents — great for cleanup!'}
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!hasTree && (
          <p className="text-center text-gray-400 text-sm mt-4">
            Build a tree first to try traversals ☝️
          </p>
        )}
      </motion.div>
    </section>
  );
}
