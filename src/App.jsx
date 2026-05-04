import React, { useCallback, useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import Hero from './components/Hero';
import TreeVisualizer from './components/TreeVisualizer';
import ControlPanel from './components/ControlPanel';
import ExplanationPanel from './components/ExplanationPanel';
import TraversalSection from './components/TraversalSection';
import TheoryAccordion from './components/TheoryAccordion';
import GameMode from './components/GameMode';
import ConceptMode from './components/ConceptMode';
import { useBSTOperations } from './hooks/useBSTOperations';
import { useAnimationQueue } from './hooks/useAnimationQueue';
import { useConceptMode } from './hooks/useConceptMode';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    tree,
    treeVersion,
    insertValue,
    buildTree,
    clearTree,
    randomTree,
    runTraversal,
    stats,
  } = useBSTOperations();

  const {
    currentIndex,
    isPlaying,
    animationSpeed,
    stepMode,
    highlightedNodes,
    currentExplanation,
    traversalOutput,
    totalSteps,
    progress,
    isComplete,
    startAnimation,
    playNext,
    playPrevious,
    pause,
    resume,
    reset,
    skipToEnd,
    setAnimationSpeed,
    setStepMode,
  } = useAnimationQueue(1000);

  const conceptState = useConceptMode(tree, treeVersion);

  const builderRef = useRef(null);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case ' ':
          e.preventDefault();
          isPlaying ? pause() : resume();
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (conceptState.isConceptMode) {
            conceptState.nextConcept();
          } else {
            playNext();
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (conceptState.isConceptMode) {
            conceptState.prevConcept();
          } else {
            playPrevious();
          }
          break;
        case 'r':
        case 'R':
          if (!e.metaKey && !e.ctrlKey) {
            e.preventDefault();
            reset();
          }
          break;
        case 'c':
        case 'C':
          if (!e.metaKey && !e.ctrlKey) {
            e.preventDefault();
            conceptState.setIsConceptMode(!conceptState.isConceptMode);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, pause, resume, playNext, playPrevious, reset, conceptState]);

  const scrollToBuilder = useCallback(() => {
    document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleBuild = useCallback(
    (values) => {
      const steps = buildTree(values);
      startAnimation(steps);
    },
    [buildTree, startAnimation]
  );

  const handleInsert = useCallback(
    (value) => {
      const steps = insertValue(value);
      startAnimation(steps);
    },
    [insertValue, startAnimation]
  );

  const handleClear = useCallback(() => {
    clearTree();
    reset();
  }, [clearTree, reset]);

  const handleRandom = useCallback(() => {
    const steps = randomTree();
    startAnimation(steps);
    return steps;
  }, [randomTree, startAnimation]);

  const handleTraversal = useCallback(
    (type) => {
      const result = runTraversal(type);
      startAnimation(result.steps);
      return result;
    },
    [runTraversal, startAnimation]
  );

  const navLinks = [
    { href: '#builder', label: 'Builder' },
    { href: '#concept-mode', label: 'Concepts' },
    { href: '#traversals', label: 'Traversals' },
    { href: '#game', label: 'Challenges' },
    { href: '#theory', label: 'Theory' },
  ];

  return (
    <div className="min-h-screen bg-animated-gradient">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/40 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <a href="#hero" className="flex items-center gap-2 font-bold text-gray-700">
              <span className="text-xl">🌳</span>
              <span className="gradient-text-alt text-lg">Logic Garden</span>
            </a>

            {/* Desktop nav */}
            <div className="hidden sm:flex items-center gap-5 text-sm font-medium text-gray-500">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-primary-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              {/* Concept Mode Toggle */}
              <button
                onClick={() => {
                  conceptState.setIsConceptMode(!conceptState.isConceptMode);
                  if (!conceptState.isConceptMode) {
                    setTimeout(() => {
                      document.getElementById('concept-mode')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  conceptState.isConceptMode
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg shadow-primary-200'
                    : 'bg-white/50 text-gray-500 hover:bg-primary-50 hover:text-primary-600 border border-white/30'
                }`}
              >
                {conceptState.isConceptMode ? '✨ Concept Mode ON' : '📖 Concept Mode'}
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="sm:hidden p-2 rounded-xl hover:bg-white/30 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <HiX className="w-6 h-6 text-gray-600" />
              ) : (
                <HiMenu className="w-6 h-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="sm:hidden overflow-hidden backdrop-blur-xl bg-white/60 border-t border-white/20"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-xl text-sm font-medium text-gray-600
                               hover:bg-primary-50 hover:text-primary-600 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    conceptState.setIsConceptMode(!conceptState.isConceptMode);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-primary-600
                             bg-primary-50 hover:bg-primary-100 transition-colors"
                >
                  {conceptState.isConceptMode ? '✨ Concept Mode ON' : '📖 Switch to Concept Mode'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Sections */}
      <Hero onGetStarted={scrollToBuilder} />

      <div ref={builderRef}>
        <TreeVisualizer
          tree={tree}
          treeVersion={treeVersion}
          highlightedNodes={highlightedNodes}
          onBuild={handleBuild}
          onClear={handleClear}
          onRandom={handleRandom}
          onInsert={handleInsert}
        />
      </div>

      <ControlPanel
        animationSpeed={animationSpeed}
        setAnimationSpeed={setAnimationSpeed}
        isPlaying={isPlaying}
        stepMode={stepMode}
        setStepMode={setStepMode}
        onPlay={() => {}}
        onPause={pause}
        onResume={resume}
        onReset={reset}
        onNext={playNext}
        onPrevious={playPrevious}
        onSkipToEnd={skipToEnd}
        currentIndex={currentIndex}
        totalSteps={totalSteps}
        progress={progress}
        isComplete={isComplete}
        stats={stats}
      />

      {/* Concept Understanding Mode */}
      <AnimatePresence>
        {conceptState.isConceptMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <ConceptMode
              tree={tree}
              treeVersion={treeVersion}
              conceptState={conceptState}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Concept Mode CTA Banner (when not active) */}
      {!conceptState.isConceptMode && (
        <section className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card-strong p-8 max-w-3xl mx-auto text-center"
          >
            <span className="text-4xl block mb-3">🧠</span>
            <h3 className="text-2xl font-bold gradient-text-alt mb-2">
              Concept Understanding Mode
            </h3>
            <p className="text-gray-500 mb-5 max-w-lg mx-auto">
              Explore 12 BST concepts interactively. See nodes highlight, read explanations,
              view linked code, and test yourself with quizzes.
            </p>
            <button
              onClick={() => {
                conceptState.setIsConceptMode(true);
                setTimeout(() => {
                  document.getElementById('concept-mode')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="btn-primary text-base px-6 py-3"
            >
              📖 Switch to Concept Mode
            </button>
          </motion.div>
        </section>
      )}

      <TraversalSection
        onTraversal={handleTraversal}
        traversalOutput={traversalOutput}
        hasTree={tree.size > 0}
      />

      <GameMode />

      <TheoryAccordion />

      {/* Keyboard Shortcuts */}
      <section className="section-container">
        <div className="glass-card-strong p-6 max-w-2xl mx-auto">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span className="text-xl">⌨️</span> Keyboard Shortcuts
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
            {[
              { key: 'Space', action: 'Play / Pause' },
              { key: '→', action: 'Next Step / Concept' },
              { key: '←', action: 'Prev Step / Concept' },
              { key: 'R', action: 'Reset Animation' },
              { key: 'C', action: 'Toggle Concept Mode' },
            ].map((shortcut) => (
              <div key={shortcut.key} className="flex items-center gap-2">
                <kbd className="px-2 py-1 rounded-lg bg-white/50 border border-white/30
                               text-xs font-mono font-bold text-gray-600 shadow-sm">
                  {shortcut.key}
                </kbd>
                <span className="text-gray-500">{shortcut.action}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="gradient-text-alt text-xl font-bold mb-2">🌳 The Logic Garden</p>
          <p className="text-gray-400 text-sm mb-4">
            Making data structures beautiful, one node at a time.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-300 mb-3">
            <span>✅ BST Properties</span>
            <span>✅ Concept Explorer</span>
            <span>✅ Code Sync</span>
            <span>✅ Interactive Quiz</span>
            <span>✅ Auto Demo</span>
            <span>✅ 12 Concepts</span>
          </div>
          <p className="text-xs text-gray-300">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </footer>

      {/* Explanation Panel (fixed bottom) */}
      {!conceptState.isConceptMode && (
        <ExplanationPanel
          explanation={currentExplanation}
          currentStep={currentIndex}
          totalSteps={totalSteps}
        />
      )}
    </div>
  );
}
