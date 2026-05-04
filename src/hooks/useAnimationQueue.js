import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Sequential animation queue with play/pause/step controls.
 */
export function useAnimationQueue(defaultSpeed = 1000) {
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(defaultSpeed);
  const [stepMode, setStepMode] = useState(false);
  const [highlightedNodes, setHighlightedNodes] = useState(new Map());
  const [highlightedEdges, setHighlightedEdges] = useState(new Set());
  const [currentExplanation, setCurrentExplanation] = useState('');
  const [visibleNodes, setVisibleNodes] = useState(new Set());
  const [traversalOutput, setTraversalOutput] = useState([]);

  const timerRef = useRef(null);
  const queueRef = useRef([]);

  // Sync queue ref
  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  const clearHighlights = useCallback(() => {
    setHighlightedNodes(new Map());
    setHighlightedEdges(new Set());
    setCurrentExplanation('');
  }, []);

  const executeStep = useCallback(
    (step, index) => {
      if (!step) return;

      setCurrentExplanation(step.explanation || '');

      switch (step.type) {
        case 'COMPARE': {
          const newHighlights = new Map();
          newHighlights.set(step.withId, {
            type: 'comparing',
            direction: step.decision,
          });
          setHighlightedNodes(newHighlights);
          break;
        }
        case 'CREATE': {
          if (step.parentId) {
            setVisibleNodes((prev) => new Set([...prev, `node-for-${step.value}`]));
          }
          const newHighlights = new Map();
          newHighlights.set(`created-${step.value}`, { type: 'created' });
          setHighlightedNodes(newHighlights);
          break;
        }
        case 'VISIT': {
          const newHighlights = new Map();
          newHighlights.set(step.nodeId, { type: 'visiting' });
          setHighlightedNodes(newHighlights);
          setTraversalOutput(step.resultSoFar || []);
          break;
        }
        case 'FOUND': {
          const newHighlights = new Map();
          newHighlights.set(step.nodeId, { type: 'found' });
          setHighlightedNodes(newHighlights);
          break;
        }
        case 'NOT_FOUND':
        case 'DUPLICATE':
          clearHighlights();
          break;
        default:
          break;
      }
    },
    [clearHighlights]
  );

  const playNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const nextIndex = prev + 1;
      if (nextIndex < queueRef.current.length) {
        executeStep(queueRef.current[nextIndex], nextIndex);
        return nextIndex;
      } else {
        setIsPlaying(false);
        // Clear highlights after a delay when done
        setTimeout(() => {
          clearHighlights();
        }, 1500);
        return prev;
      }
    });
  }, [executeStep, clearHighlights]);

  const playPrevious = useCallback(() => {
    setCurrentIndex((prev) => {
      const prevIndex = Math.max(prev - 1, 0);
      if (prevIndex >= 0 && queueRef.current[prevIndex]) {
        executeStep(queueRef.current[prevIndex], prevIndex);
      }
      return prevIndex;
    });
  }, [executeStep]);

  // Auto-play timer
  useEffect(() => {
    if (isPlaying && !stepMode && currentIndex < queue.length - 1) {
      timerRef.current = setTimeout(playNext, animationSpeed);
      return () => clearTimeout(timerRef.current);
    }
  }, [isPlaying, stepMode, currentIndex, queue.length, animationSpeed, playNext]);

  const startAnimation = useCallback(
    (steps) => {
      setQueue(steps);
      queueRef.current = steps;
      setCurrentIndex(-1);
      setTraversalOutput([]);
      clearHighlights();

      if (!stepMode) {
        setIsPlaying(true);
        // Execute first step after a brief delay
        setTimeout(() => {
          setCurrentIndex(0);
          if (steps.length > 0) {
            executeStep(steps[0], 0);
          }
        }, 200);
      }
    },
    [stepMode, clearHighlights, executeStep]
  );

  const pause = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const resume = useCallback(() => {
    if (currentIndex < queue.length - 1) {
      setIsPlaying(true);
    }
  }, [currentIndex, queue.length]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(-1);
    setTraversalOutput([]);
    clearHighlights();
    if (timerRef.current) clearTimeout(timerRef.current);
  }, [clearHighlights]);

  const skipToEnd = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (queue.length > 0) {
      const lastStep = queue[queue.length - 1];
      setCurrentIndex(queue.length - 1);
      executeStep(lastStep, queue.length - 1);
    }
  }, [queue, executeStep]);

  return {
    // State
    queue,
    currentIndex,
    isPlaying,
    animationSpeed,
    stepMode,
    highlightedNodes,
    highlightedEdges,
    currentExplanation,
    visibleNodes,
    traversalOutput,
    totalSteps: queue.length,
    progress: queue.length > 0 ? ((currentIndex + 1) / queue.length) * 100 : 0,
    isComplete: currentIndex >= queue.length - 1 && queue.length > 0,

    // Actions
    startAnimation,
    playNext,
    playPrevious,
    pause,
    resume,
    reset,
    skipToEnd,
    setAnimationSpeed,
    setStepMode,
    clearHighlights,
  };
}
