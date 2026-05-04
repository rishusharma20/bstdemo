import React from 'react';
import { motion } from 'framer-motion';
import {
  HiPlay,
  HiPause,
  HiRefresh,
  HiChevronLeft,
  HiChevronRight,
  HiFastForward,
} from 'react-icons/hi';

/**
 * Control panel with speed slider, playback controls, step mode, and stats.
 */
export default function ControlPanel({
  animationSpeed,
  setAnimationSpeed,
  isPlaying,
  stepMode,
  setStepMode,
  onPlay,
  onPause,
  onResume,
  onReset,
  onNext,
  onPrevious,
  onSkipToEnd,
  currentIndex,
  totalSteps,
  progress,
  isComplete,
  stats,
}) {
  const { height, nodeCount, comparisons, balanceFactor, isBalanced } = stats;

  return (
    <section id="controls" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Playback Controls */}
        <div className="glass-card-strong p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span className="text-xl">▶️</span> Playback
          </h3>

          {/* Main controls */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <button
              onClick={onPrevious}
              disabled={currentIndex <= 0}
              className="p-2 rounded-xl bg-white/50 hover:bg-white/80 disabled:opacity-30
                         transition-all duration-200 border border-white/30"
              aria-label="Previous step"
            >
              <HiChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {isPlaying ? (
              <button
                onClick={onPause}
                className="p-3 rounded-2xl bg-gradient-to-r from-primary-500 to-secondary-500
                           text-white shadow-lg hover:shadow-glow-purple transition-all duration-200"
                aria-label="Pause animation"
              >
                <HiPause className="w-6 h-6" />
              </button>
            ) : (
              <button
                onClick={onResume}
                className="p-3 rounded-2xl bg-gradient-to-r from-primary-500 to-secondary-500
                           text-white shadow-lg hover:shadow-glow-purple transition-all duration-200"
                aria-label="Play animation"
              >
                <HiPlay className="w-6 h-6" />
              </button>
            )}

            <button
              onClick={onNext}
              disabled={isComplete}
              className="p-2 rounded-xl bg-white/50 hover:bg-white/80 disabled:opacity-30
                         transition-all duration-200 border border-white/30"
              aria-label="Next step"
            >
              <HiChevronRight className="w-5 h-5 text-gray-600" />
            </button>

            <button
              onClick={onSkipToEnd}
              disabled={isComplete}
              className="p-2 rounded-xl bg-white/50 hover:bg-white/80 disabled:opacity-30
                         transition-all duration-200 border border-white/30"
              aria-label="Skip to end"
            >
              <HiFastForward className="w-5 h-5 text-gray-600" />
            </button>

            <button
              onClick={onReset}
              className="p-2 rounded-xl bg-white/50 hover:bg-white/80
                         transition-all duration-200 border border-white/30"
              aria-label="Reset animation"
            >
              <HiRefresh className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Progress bar */}
          {totalSteps > 0 && (
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Step {Math.max(currentIndex + 1, 0)} of {totalSteps}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          )}

          {/* Step mode toggle */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Step-by-step mode</span>
            <button
              onClick={() => setStepMode(!stepMode)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                stepMode
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500'
                  : 'bg-gray-300'
              }`}
              role="switch"
              aria-checked={stepMode}
              aria-label="Toggle step-by-step mode"
            >
              <motion.div
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md"
                animate={{ left: stepMode ? '26px' : '2px' }}
                transition={{ duration: 0.2 }}
              />
            </button>
          </div>
        </div>

        {/* Speed Control */}
        <div className="glass-card-strong p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span className="text-xl">⚡</span> Animation Speed
          </h3>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl" title="Slower">🐢</span>
              <span className="text-sm font-medium text-gray-500">
                {animationSpeed}ms
              </span>
              <span className="text-2xl" title="Faster">🐇</span>
            </div>
            <input
              type="range"
              min={200}
              max={2000}
              step={100}
              value={2200 - animationSpeed}
              onChange={(e) => setAnimationSpeed(2200 - parseInt(e.target.value, 10))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer
                         bg-gradient-to-r from-primary-200 to-secondary-200
                         [&::-webkit-slider-thumb]:appearance-none
                         [&::-webkit-slider-thumb]:w-5
                         [&::-webkit-slider-thumb]:h-5
                         [&::-webkit-slider-thumb]:rounded-full
                         [&::-webkit-slider-thumb]:bg-gradient-to-r
                         [&::-webkit-slider-thumb]:from-primary-500
                         [&::-webkit-slider-thumb]:to-secondary-500
                         [&::-webkit-slider-thumb]:shadow-lg
                         [&::-webkit-slider-thumb]:cursor-pointer"
              aria-label="Animation speed"
            />
          </div>

          {/* Quick presets */}
          <div className="flex gap-2">
            {[
              { label: 'Slow', value: 1500 },
              { label: 'Normal', value: 1000 },
              { label: 'Fast', value: 500 },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => setAnimationSpeed(preset.value)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all duration-200
                  ${
                    animationSpeed === preset.value
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-md'
                      : 'bg-white/40 text-gray-600 hover:bg-white/60 border border-white/30'
                  }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tree Statistics */}
        <div className="glass-card-strong p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span className="text-xl">📊</span> Tree Statistics
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-xl bg-white/30">
              <div className="stat-value">{height}</div>
              <div className="stat-label">Height</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/30">
              <div className="stat-value">{nodeCount}</div>
              <div className="stat-label">Nodes</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/30">
              <div className="stat-value">{comparisons}</div>
              <div className="stat-label">Comparisons</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/30">
              <div
                className={`text-2xl font-bold ${
                  nodeCount === 0
                    ? 'text-gray-400'
                    : isBalanced
                    ? 'text-green-500'
                    : 'text-red-500'
                }`}
              >
                {nodeCount === 0 ? '—' : balanceFactor}
              </div>
              <div className="stat-label">Balance</div>
              {nodeCount > 0 && (
                <div
                  className={`text-[10px] mt-0.5 font-medium ${
                    isBalanced ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {isBalanced ? '✓ Balanced' : '✗ Unbalanced'}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
