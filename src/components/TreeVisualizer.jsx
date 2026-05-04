import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TreeCanvas from './TreeCanvas';
import { useTreeLayout } from '../hooks/useTreeLayout';
import { HiSparkles, HiTrash, HiPlay, HiLightningBolt } from 'react-icons/hi';

/**
 * Interactive BST builder with input, action buttons, and tree canvas.
 */
export default function TreeVisualizer({
  tree,
  treeVersion,
  highlightedNodes,
  onBuild,
  onClear,
  onRandom,
  onInsert,
}) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(800);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const { positions, edges } = useTreeLayout(tree, treeVersion, containerWidth, 500);

  const handleBuild = useCallback(() => {
    setError('');
    setSuccessMsg('');

    const raw = inputValue.trim();
    if (!raw) {
      setError('Please enter some numbers first!');
      return;
    }

    const parts = raw.split(/[,\s]+/).filter(Boolean);
    const values = parts.map((p) => parseInt(p, 10));

    if (values.some(isNaN)) {
      setError('Only numbers are allowed. Use commas or spaces to separate.');
      return;
    }

    if (values.length > 15) {
      setError('Maximum 15 nodes for readability. Please reduce your input.');
      return;
    }

    const uniqueValues = [...new Set(values)];
    if (uniqueValues.length < values.length) {
      setSuccessMsg(`Duplicates removed. Building tree with: ${uniqueValues.join(', ')}`);
    }

    onBuild(uniqueValues);
  }, [inputValue, onBuild]);

  const handleRandom = useCallback(() => {
    setError('');
    setSuccessMsg('');
    const steps = onRandom();
    const values = [];
    steps.forEach((s) => {
      if (s.type === 'CREATE') values.push(s.value);
    });
    setInputValue(values.join(', '));
    setSuccessMsg(`Random tree generated with ${values.length} nodes! 🎲`);
  }, [onRandom]);

  const handleClear = useCallback(() => {
    onClear();
    setInputValue('');
    setError('');
    setSuccessMsg('');
  }, [onClear]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBuild();
    }
  };

  // Quick insert single value
  const handleQuickInsert = useCallback(() => {
    const raw = inputValue.trim();
    const parts = raw.split(/[,\s]+/).filter(Boolean);
    const last = parts[parts.length - 1];
    const num = parseInt(last, 10);
    if (!isNaN(num)) {
      onInsert(num);
    }
  }, [inputValue, onInsert]);

  return (
    <section id="builder" className="section-container" ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text-alt mb-3">
            Interactive Tree Builder
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Enter numbers to build your BST, or generate a random tree. Watch each node
            find its perfect position.
          </p>
        </div>

        {/* Input Panel */}
        <div className="glass-card-strong p-6 mb-6 max-w-2xl mx-auto">
          <label
            htmlFor="tree-input"
            className="block text-sm font-semibold text-gray-600 mb-2"
          >
            Enter numbers separated by commas
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="tree-input"
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setError('');
              }}
              onKeyDown={handleKeyDown}
              placeholder="e.g., 50, 30, 70, 20, 40, 60, 80"
              className="input-field flex-1"
              aria-describedby="input-help"
              maxLength={100}
            />
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={handleBuild}
                className="btn-primary flex items-center gap-2 text-sm"
                aria-label="Build tree from input"
              >
                <HiPlay className="w-4 h-4" />
                Build
              </button>
              <button
                onClick={handleRandom}
                className="btn-accent flex items-center gap-2 text-sm"
                aria-label="Generate random tree"
              >
                <HiSparkles className="w-4 h-4" />
                Random
              </button>
              <button
                onClick={handleClear}
                className="btn-secondary flex items-center gap-2 text-sm"
                aria-label="Clear tree"
              >
                <HiTrash className="w-4 h-4" />
              </button>
            </div>
          </div>
          <p id="input-help" className="text-xs text-gray-400 mt-2">
            Maximum 15 nodes • Numbers only • Duplicates auto-removed
          </p>

          {/* Error / Success messages */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-red-500 text-sm mt-2 flex items-center gap-1"
              >
                ⚠️ {error}
              </motion.p>
            )}
            {successMsg && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-green-600 text-sm mt-2 flex items-center gap-1"
              >
                ✅ {successMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Tree Canvas */}
        <div className="glass-card p-4 sm:p-6">
          <TreeCanvas
            tree={tree}
            positions={positions}
            edges={edges}
            highlightedNodes={highlightedNodes}
            treeVersion={treeVersion}
          />
        </div>
      </motion.div>
    </section>
  );
}
