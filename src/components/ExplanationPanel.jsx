import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiInformationCircle, HiArrowLeft, HiArrowRight } from 'react-icons/hi';

/**
 * Fixed bottom explanation panel showing current animation step context.
 */
export default function ExplanationPanel({ explanation, currentStep, totalSteps }) {
  if (!explanation && totalSteps === 0) return null;

  return (
    <AnimatePresence>
      {explanation && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50
                     w-[90vw] max-w-[600px]
                     backdrop-blur-xl bg-white/70 border border-white/40
                     rounded-2xl shadow-2xl p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500
                              flex items-center justify-center">
                <HiInformationCircle className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-bold text-gray-700">What's Happening?</h3>
                {totalSteps > 0 && (
                  <span className="text-xs text-gray-400 font-medium">
                    Step {currentStep + 1}/{totalSteps}
                  </span>
                )}
              </div>
              <motion.p
                key={explanation}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-gray-600 text-sm leading-relaxed"
              >
                {explanation}
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
