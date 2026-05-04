import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Left panel with selectable concept cards for Concept Understanding Mode.
 */
export default function ConceptSelector({
  concepts,
  selectedConceptId,
  onSelectConcept,
  onNextConcept,
  onPrevConcept,
  onStartQuiz,
  onToggleAutoDemo,
  autoDemoActive,
  quizActive,
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/20">
        <h3 className="font-bold text-gray-700 text-lg flex items-center gap-2">
          <span>📖</span> Concepts
        </h3>
        <p className="text-xs text-gray-400 mt-1">Select a concept to explore</p>
      </div>

      {/* Scrollable concept list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 concept-scrollbar">
        {concepts.map((concept, index) => {
          const isSelected = selectedConceptId === concept.id;
          return (
            <motion.button
              key={concept.id}
              onClick={() => onSelectConcept(concept.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-left p-3 rounded-xl transition-all duration-200 group relative
                ${isSelected
                  ? 'bg-gradient-to-r from-primary-500/20 to-secondary-500/20 border-2 border-primary-400/50 shadow-lg shadow-primary-200/30'
                  : 'bg-white/30 border border-white/20 hover:bg-white/50 hover:border-primary-200/50'
                }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-lg flex-shrink-0">{concept.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className={`text-sm font-semibold truncate ${isSelected ? 'text-primary-700' : 'text-gray-700'}`}>
                    {concept.label}
                  </div>
                  <div className={`text-xs truncate ${isSelected ? 'text-primary-500' : 'text-gray-400'}`}>
                    {concept.shortDesc}
                  </div>
                </div>
                {concept.needsNodeSelection && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-md flex-shrink-0">
                    click
                  </span>
                )}
              </div>
              {isSelected && (
                <motion.div
                  layoutId="concept-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary-500 to-secondary-500 rounded-r-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Bottom actions */}
      <div className="p-3 border-t border-white/20 space-y-2">
        {/* Navigation */}
        {selectedConceptId && (
          <div className="flex gap-2">
            <button
              onClick={onPrevConcept}
              className="flex-1 py-2 px-3 text-xs font-medium text-gray-500 bg-white/30 rounded-xl
                         hover:bg-white/50 transition-colors"
            >
              ← Previous
            </button>
            <button
              onClick={onNextConcept}
              className="flex-1 py-2 px-3 text-xs font-medium text-primary-600 bg-primary-50/50 rounded-xl
                         hover:bg-primary-100/50 transition-colors"
            >
              Next →
            </button>
          </div>
        )}

        {/* Quiz button */}
        <button
          onClick={() => onStartQuiz(0)}
          className={`w-full py-2.5 px-3 text-sm font-semibold rounded-xl transition-all
            ${quizActive
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-200'
              : 'bg-gradient-to-r from-amber-400 to-orange-400 text-white hover:shadow-lg hover:shadow-amber-200/50'
            }`}
        >
          {quizActive ? '🧩 Quiz Active...' : '🧩 Take a Quiz'}
        </button>

        {/* Auto Demo */}
        <button
          onClick={onToggleAutoDemo}
          className={`w-full py-2 px-3 text-sm font-medium rounded-xl transition-all
            ${autoDemoActive
              ? 'bg-green-500 text-white animate-pulse'
              : 'bg-white/40 text-gray-600 hover:bg-white/60 border border-white/30'
            }`}
        >
          {autoDemoActive ? '⏹ Stop Demo' : '▶️ Auto Demo'}
        </button>
      </div>
    </div>
  );
}
